"use client";

import { createRecipe, CreateRecipeParams } from "@/lib/api/clientApi";
import ImagePicker from "../ImagePicker/ImagePicker";
import css from "./AddRecipeForm.module.css";
import { useEffect, useId, useState } from "react";
import {
  Form,
  Formik,
  FormikHelpers,
  useFormikContext,
  Field,
  ErrorMessage,
} from "formik";
import * as Yup from "yup";
import { useRecipeStore } from "@/lib/store/recipeStore";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import axios from "axios";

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
    .min(2, "Title must be at least 2 characters")
    .max(20, "Title is too long!")
    .matches(
      /^[a-zA-Z][a-zA-Z\s'-]*$/,
      "Use English letters, spaces, apostrophes, or hyphens."
    )
    .required("Please enter title."),
});

// Створюємо дочірній компонент, щоб отримати доступ до контексту Formik.
// useFormikContext не можна використовувати поза провайдером Formik.
function RecipeFields() {
  const { values, touched, errors, isSubmitting } =
    useFormikContext<CreateRecipeParams>();
  const setDraft = useRecipeStore(state => state.setDraft);
  const fieldId = useId();

  // Зберігаємо поточні значення форми в Zustand
  useEffect(() => {
    setDraft(values);
  }, [values, setDraft]);

  //визначаємо, чи потрібно змінити оформлення input
  const hasTitleError = touched.title && Boolean(errors.title);

  return (
    <div className={css.gen_info}>
      <h3>General Information</h3>
      <label htmlFor={`${fieldId}-title`} className={css.label}>
        Recipe Title
        {/* Formik самостійно:
- отримує значення поля;
- відстежує його зміни;
- оновлює values.title;
- передає значення у handleSubmit.
Тобто більше не потрібно самостійно писати onChange та value */}
        <Field
          type="text"
          name="title"
          id={`${fieldId}-title`}
          className={`${css.input} ${hasTitleError ? css.error : ""}`}
          placeholder="Enter the name of your recipe"
          //повідомляємо допоміжним технологіям про помилку
          aria-invalid={Boolean(hasTitleError)}
          //пов'язуємо поле з повідомленням про помилку
          aria-describedby={`${fieldId}-title-error`}
          //блокуємо повторну відправку під час submit
          disabled={isSubmitting}
        />
        {/* Виводить повідомлення про помилку, якщо Yup не пройшла валідацію відповідного поля */}
        <ErrorMessage
          name="title"
          component="span"
          id={`${fieldId}-title-error`}
        />
      </label>

      <button type="submit" className={css.button}>
        Publish Recipe
      </button>
    </div>
  );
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
      const response = await createRecipe(values);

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
    return null;
  }

  // Після гідратації передаємо відновлену чернетку у Formik
  return (
    <Formik
      initialValues={draft}
      validationSchema={schema}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}>
        <div>
          <h3>Upload Photo</h3>
          <ImagePicker onChangePhoto={setFile} />
        </div>
        <RecipeFields />
      </Form>
    </Formik>
  );
}
