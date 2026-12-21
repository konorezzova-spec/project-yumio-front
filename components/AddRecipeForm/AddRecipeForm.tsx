"use client";

import { createRecipe, CreateRecipeParams } from "@/lib/api/clientApi";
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

const initialValues: CreateRecipeParams = {
  title: "",
  category: "",
  area: "",
  instructions: "",
  description: "",
  time: 0,
  calories: null,
  ingredients: [],
};

const schema = Yup.object({
  title: Yup.string()
    .trim()
    .min(2, "Title must be at least 2 characters")
    .max(20, "Title is too long!")
    // .matches(
    //   /^[a-zA-Z][a-zA-Z\s'-]*$/,
    //   "Use English letters, spaces, apostrophes, or hyphens."
    // )
    .required("Please enter title."),

  description: Yup.string()
    .trim()
    .min(2, "Description must be at least 2 characters")
    .max(100, "Description is too long!")
    .required("Please enter description."),

  time: Yup.number()
    .typeError("Cooking time must be a number")
    .integer("Enter a whole number")
    .min(1, "Cooking time must be at least 1 minute")
    .max(1440, "Cooking time cannot exceed 1440 minutes")
    .required("Please enter cooking time"),
});

// Створюємо дочірній компонент, щоб отримати доступ до контексту Formik.
// useFormikContext не можна використовувати поза провайдером Formik.
function RecipeDraftSync() {
  const { values } = useFormikContext<CreateRecipeParams>();
  const setDraft = useRecipeStore(state => state.setDraft);

  // Зберігаємо поточні значення форми в Zustand
  useEffect(() => {
    setDraft(values);
  }, [values, setDraft]);

  return null;
}

export default function AddRecipeForm() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);

  const draft = useRecipeStore(state => state.draft);
  const clearDraft = useRecipeStore(state => state.clearDraft);
  const hasHydrated = useRecipeStore(state => state.hasHydrated);

  const handleSubmit = async (
    values: CreateRecipeParams,
    actions: FormikHelpers<CreateRecipeParams>
  ) => {
    try {
      const response = await createRecipe(values, file);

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
        <div className={css.gen_info}>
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

          <button type="submit" className={css.button}>
            Publish Recipe
          </button>
        </div>
      </Form>
    </Formik>
  );
}
