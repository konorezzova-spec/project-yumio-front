"use client";

import { createRecipe } from "@/lib/api/clientApi";
import ImagePicker from "../ImagePicker/ImagePicker";
import css from "./AddRecipeForm.module.css";
import { useEffect, useState } from "react";
import { Form, Formik, FormikHelpers, useFormikContext } from "formik";
import * as Yup from "yup";
import { useRecipeStore } from "@/lib/store/recipeStore";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import axios from "axios";
import Loader from "../Loader/Loader";
import FormikField from "./FormikField";
import { Category, Ingredient } from "@/types/recipe";
import FormikSelect from "./FormikSelect";
import IngredientsSection from "./IngredientsSection/IngredientsSection";

export interface FormValues {
  title: string;
  category: string;
  // area: string;
  instructions: string;
  description: string;
  time: string;
  calories: string;
  //   ingredientId: string;
  amount: string;
  ingredients: {
    id: string;
    measure: string;
  }[];
}

const initialValues: FormValues = {
  title: "",
  category: "",
  // area: "",
  instructions: "",
  description: "",
  time: "",
  calories: "",
  //   ingredientId: "",
  amount: "",
  ingredients: [],
};

const schema = Yup.object({
  title: Yup.string()
    .trim()
    .min(2, "Title must be at least 2 characters")
    .max(50, "Title is too long!")
    .required("Please enter title."),

  description: Yup.string()
    .trim()
    .min(2, "Description must be at least 2 characters")
    .max(1000, "Description is too long!")
    .required("Please enter description."),

  time: Yup.number()
    .typeError("Cooking time must be a number")
    .integer("Enter a whole number")
    .min(1, "Cooking time must be at least 1 minute")
    .max(1440, "Cooking time cannot exceed 1440 minutes")
    .required("Please enter cooking time"),

  calories: Yup.number()
    .transform((value, originalValue) => (originalValue === "" ? null : value))
    .nullable()
    .integer("Enter a whole number")
    .min(0, "Calories cannot be negative")
    .max(5000, "Calories cannot exceed 5000 cals"),

  category: Yup.string().required("Please select a category"),
});

// Створюємо дочірній компонент, щоб отримати доступ до контексту Formik.
// useFormikContext не можна використовувати поза провайдером Formik.
function RecipeDraftSync() {
  const { values } = useFormikContext<FormValues>();
  const setDraft = useRecipeStore(state => state.setDraft);

  // Зберігаємо поточні значення форми в Zustand
  useEffect(() => {
    setDraft(values);
  }, [values, setDraft]);

  return null;
}

interface AddRecipeFormProps {
  ingredients: Ingredient[];
  categories: Category[];
}
export default function AddRecipeForm({
  ingredients,
  categories,
}: AddRecipeFormProps) {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);

  const draft = useRecipeStore(state => state.draft);
  const clearDraft = useRecipeStore(state => state.clearDraft);
  const hasHydrated = useRecipeStore(state => state.hasHydrated);

  const handleSubmit = async (
    values: FormValues,
    actions: FormikHelpers<FormValues>
  ) => {
    try {
      const payload = {
        ...values,
        time: Number(values.time),
        calories:
          values.calories.trim() === "" ? null : Number(values.calories),
      };
      const response = await createRecipe(payload, file);

      if (response) {
        clearDraft();
        actions.resetForm({ values: initialValues });
        router.push(`/recipes/${response._id}`);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Creating failed");
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };

  // Чекаємо відновлення чернетки з LocalStorage
  if (!hasHydrated) {
    return <Loader />;
  }

  // Після гідратації передаємо відновлену чернетку у Formik
  return (
    <Formik
      initialValues={draft}
      validationSchema={schema}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}>
        <RecipeDraftSync />
        <div>
          <h3>Upload Photo</h3>
          <ImagePicker onChangePhoto={setFile} />
        </div>

        <div className={css.main_box}>
          <section className={css.gen_info}>
            <h3>General Information</h3>
            <FormikField
              name="title"
              label="Recipe Title"
              placeholder="Enter the name of your recipe"
            ></FormikField>

            <FormikField
              name="description"
              label="Recipe Description"
              as="textarea"
              rows={4}
              placeholder="Enter a brief description of your recipe"
            />

            <FormikField
              name="time"
              label="Cooking time in minutes"
              placeholder="10"
              type="number"
              min={1}
              max={1440}
              step={1}
            />

            <div className={css.calories_box}>
              <FormikField
                name="calories"
                label="Calories"
                placeholder="150"
                type="number"
                max={5000}
                step={5}
                className={css.calories}
              />
              <FormikSelect
                name="category"
                label="Category"
                options={categories.map(category => ({
                  value: category.name,
                  label: category.name,
                }))}
                className={css.category}
              />
            </div>
          </section>
          <IngredientsSection ingredientsList={ingredients} />

          <section className={css.instructions}>
            <h3>Instructions</h3>
            <FormikField
              name="instructions"
              label=""
              as="textarea"
              rows={4}
              placeholder="Enter a text"
            />
          </section>

          <button type="submit" className={css.button}>
            Publish Recipe
          </button>
        </div>
      </Form>
    </Formik>
  );
}
