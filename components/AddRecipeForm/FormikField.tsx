"use client";

import { useField } from "formik";
import css from "./FormikField.module.css";
import { useId } from "react";

interface FormikFieldProps {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  as?: "input" | "textarea";
  rows?: number;
  disabled?: boolean;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
}

export default function FormikField({
  name,
  label,
  placeholder,
  type = "text",
  as = "input",
  rows,
  disabled = false,
  min,
  max,
  step,
  className,
}: FormikFieldProps) {
  //Formik знаходить поле за його name і повертає його стан
  const [field, meta] = useField(name);
  const fieldId = useId();
  // Помилка відображається лише після взаємодії з полем
  const hasError = meta.touched && Boolean(meta.error);

  const fieldClassName = `${css.input} ${
    as === "textarea" ? css.textarea : ""
  } ${hasError ? css.error : ""}`;

  return (
    <label htmlFor={fieldId} className={css.label}>
      {label}

      {as === "textarea" ? (
        <textarea
          //Автоматично передає: name, value, onChange, onBlur. Не потрібно вручну налаштовувати обробники подій
          {...field}
          id={fieldId}
          rows={rows}
          placeholder={placeholder}
          disabled={disabled}
          className={`${fieldClassName} ${className}`}
          aria-invalid={Boolean(hasError)}
          aria-describedby={hasError ? `${fieldId}-error` : undefined}
        />
      ) : (
        <input
          {...field}
          value={field.value ?? ""}
          id={fieldId}
          type={type}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          disabled={disabled}
          className={`${fieldClassName} ${className}`}
          aria-invalid={Boolean(hasError)}
          aria-describedby={hasError ? `${fieldId}-error` : undefined}
        />
      )}

      {hasError && (
        <span id={`${fieldId}-error`} className={css.error_message}>
          {meta.error}
        </span>
      )}
    </label>
  );
}
