"use client";
import { ApiError } from "@/app/api/api";
import { register, type RegisterRequest } from "@/lib/api/clientApi";
import { useAuthStore } from "@/lib/store/authStore";
import { useRouter } from "next/navigation";
import { useState } from "react";
import css from "./RegisterPage.module.css";
import Container from "@/components/Container/Container";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import * as Yup from "yup";

const schema = Yup.object({
  name: Yup.string().required("Please enter your name."),

  email: Yup.string()
    .email("Invalid email address.")
    .required("Please enter your email."),

  password: Yup.string()
    .min(8, "Password must be at least 8 characters.")
    .required("Please enter your password."),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match.")
    .required("Please confirm your password."),
});

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  // Отримуємо метод із стора
  const setUser = useAuthStore(state => state.setUser);
  const [showPassword, setShowPassword] = useState(false);
  //помилки валідації
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});

  const handleSubmit = async (formData: FormData) => {
    setValidationErrors({});
    setError("");
    try {
      const formValues: RegisterRequest = {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        password: formData.get("password") as string,
      };
      const values = {
        ...formValues,
        confirmPassword: formData.get("confirmPassword") as string,
      };
      // Валідація перед відправленням запиту
      await schema.validate(values, { abortEarly: false });

      const res = await register(formValues);

      // Записуємо користувача у глобальний стан
      setUser(res);
      router.push("/profile");
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        const errors: Record<string, string> = {};

        error.inner.forEach(item => {
          //гарантує, що для одного поля ми збережемо тільки першу помилку
          if (item.path && !errors[item.path]) {
            errors[item.path] = item.message;
          }
        });

        setValidationErrors(errors);
        return;
      }
      setError(
        (error as ApiError).response?.data?.error ??
          (error as ApiError).message ??
          "Oops... some error"
      );
    }
  };
  return (
    <main className={css.main_content}>
      <Container>
        <form action={handleSubmit} noValidate className={css.form}>
          <h2>Register</h2>
          <p className={css.text}>
            Join our community of culinary enthusiasts, save your favorite
            recipes, and share your cooking creations
          </p>

          <div className={css.form_group}>
            <label htmlFor="email">Enter your email address</label>
            <input
              id="email"
              type="email"
              name="email"
              className={`${css.input} ${
                validationErrors.email ? css.input_error : ""
              }`}
              placeholder="email@gmail.com"
            />
            {validationErrors.email && (
              <p className={css.error}>{validationErrors.email}</p>
            )}
          </div>

          <div className={css.form_group}>
            <label htmlFor="name">Enter your name</label>
            <input
              id="name"
              type="text"
              name="name"
              className={`${css.input} ${
                validationErrors.email ? css.input_error : ""
              }`}
              placeholder="Max"
            />
            {validationErrors.name && (
              <p className={css.error}>{validationErrors.name}</p>
            )}
          </div>

          <div className={`${css.form_group} ${css.password_wrapper}`}>
            <label htmlFor="password">
              Create a strong password
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                className={`${css.input} ${
                  validationErrors.email ? css.input_error : ""
                }`}
              />
              {validationErrors.password && (
                <p className={css.error}>{validationErrors.password}</p>
              )}
            </label>
            <button
              type="button"
              //сховала від табуляції
              tabIndex={-1}
              onClick={() => setShowPassword(prev => !prev)}
              className={css.password_toggle}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
            </button>
          </div>

          <div className={`${css.form_group} ${css.password_wrapper}`}>
            <label htmlFor="confirmPassword">
              Repeat your password
              <input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                className={`${css.input} ${
                  validationErrors.email ? css.input_error : ""
                }`}
              />
              {validationErrors.confirmPassword && (
                <p className={css.error}>{validationErrors.confirmPassword}</p>
              )}
            </label>
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setShowPassword(prev => !prev)}
              className={css.password_toggle}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
            </button>
          </div>

          <div className={css.actions}>
            <button type="submit" className={css.submit_button}>
              Create account
            </button>
          </div>

          <p>
            Already have an account?
            <Link href="/login" className={css.link}>
              {" "}
              Log in
            </Link>
          </p>

          {error && <p className={css.error}>{error}</p>}
        </form>
      </Container>
    </main>
  );
}
