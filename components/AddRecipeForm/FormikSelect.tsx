"use client";

import { useField } from "formik";
import { useId } from "react";
import css from "./FormikSelect.module.css";

interface SelectOption {
  value: string;
  label: string;
}

interface FormikSelectProps {
  name: string;
  label: string;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export default function FormikSelect({
  name,
  label,
  options,
  placeholder = "Select category",
  disabled = false,
  className,
}: FormikSelectProps) {
  const [field, meta] = useField(name);
  const fieldId = useId();

  const hasError = meta.touched && Boolean(meta.error);

  return (
    <label htmlFor={fieldId} className={css.label}>
      {label}

      <div className={css.select_wrapper}>
        <select
          {...field}
          id={fieldId}
          disabled={disabled}
          className={`${css.select} ${
            !field.value ? css.placeholder : ""
          } ${hasError ? css.error : ""} ${className}`}
          aria-invalid={Boolean(hasError)}
          aria-describedby={hasError ? `${fieldId}-error` : undefined}
        >
          <option value="" disabled>
            {placeholder}
          </option>

          {options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {hasError && (
        <span id={`${fieldId}-error`} className={css.error_message}>
          {meta.error}
        </span>
      )}
    </label>
  );
}
