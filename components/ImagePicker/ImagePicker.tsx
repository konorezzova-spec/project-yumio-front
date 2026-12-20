"use client";

import Image from "next/image";
import { ChangeEvent, useState } from "react";
import css from "./ImagePicker.module.css";

interface ImagePickerProps {
  onChangePhoto: (file: File | null) => void;
  photoUrl?: string;
}

export default function ImagePicker({
  photoUrl,
  onChangePhoto,
}: ImagePickerProps) {
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState<string>("");

  const displayedPhoto = previewUrl || photoUrl;
  //   - photoUrl — початкове фото, отримане з сервера;
  // - previewUrl — локальне прев'ю нового вибраного фото.

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    setError("");

    if (!file) return;

    // Перевіряємо тип файлу
    if (!file.type.startsWith("image/")) {
      setError("Only images");
      e.target.value = "";
      return;
    }
    // Перевіряємо розмір файлу (максимум 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError("Max file size 5MB");
      e.target.value = "";
      return;
    }

    onChangePhoto(file); // передаємо файл у батьківський компонент

    // для отримання url з файлу використовуємо FileReader
    // створюємо екземпляр FileReader
    const reader = new FileReader();
    // в метод onloadend додаємо логіку оновлення стану previewUrl
    reader.onloadend = () => {
      setPreviewUrl(reader.result as string);
    };
    // викликаємо readAsDataURL передаючи у нього файл
    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    onChangePhoto(null); // очищуємо батьківський стан
    setPreviewUrl("");
  };

  return (
    <div>
      <div className={css.picker}>
        {/* Відображаємо прев'ю якщо зображення існує */}
        {displayedPhoto && (
          <Image
            src={displayedPhoto}
            alt="Preview"
            fill
            className={css.image}
          />
        )}
        <label
          className={previewUrl ? `${css.wrapper} ${css.reload}` : css.wrapper}
        >
          <svg className={css.icon} width="49" height="49" aria-hidden="true">
            <use href="/symbol-defs.svg#photo" />
          </svg>
          {/* Цей інпут має type="file" і приймає лише зображення - завдяки accept="image/*" */}
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className={css.input}
          />
        </label>
        {previewUrl && (
          <button className={css.remove} onClick={handleRemove}>
            <svg className={css.icon} width="24" height="24" aria-hidden="true">
              <use href="/symbol-defs.svg#cross" />
            </svg>
          </button>
        )}
      </div>
      {error && <p className={css.error}>{error}</p>}
    </div>
  );
}
