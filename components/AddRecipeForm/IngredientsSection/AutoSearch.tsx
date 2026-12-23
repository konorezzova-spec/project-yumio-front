"use client";

import { useState } from "react";
import css from "./AutoSearch.module.css";
import { Ingredient } from "@/types/recipe";

interface AutoSearchProps {
  ingredients: Ingredient[];
  onSelect: (ingredient: Ingredient | null) => void;
}

export default function AutoSearch({ ingredients, onSelect }: AutoSearchProps) {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const sortedIngredients = [...ingredients].sort((a, b) =>
    a.name.localeCompare(b.name, "en")
  );
  //   - якщо поле порожнє — показуємо всі інгредієнти;
  // - якщо є текст — показуємо лише відповідні збіги.
  const filteredIngredients = search.trim()
    ? sortedIngredients.filter(ingredient =>
        ingredient.name.toLowerCase().includes(search.trim().toLowerCase())
      )
    : sortedIngredients;

  const handleSelect = (ingredient: Ingredient) => {
    onSelect(ingredient);
    setSearch(ingredient.name);
    setIsOpen(false);
  };

  return (
    <div className={css.wrapper}>
      <label htmlFor="ingredient-search" className={css.label}>
        Name
        <input
          id="ingredient-search"
          type="text"
          value={search}
          placeholder="Search ingredient..."
          onChange={e => {
            setSearch(e.target.value);
            setIsOpen(true);

            // Якщо користувач змінює текст, скидаємо попередній вибір
            onSelect(null);
          }}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
          autoComplete="off"
          className={css.input}
        />
      </label>

      {isOpen && (
        <ul className={css.dropdown}>
          {filteredIngredients.length > 0 ? (
            filteredIngredients.map(ingredient => (
              <li key={ingredient._id}>
                <button
                  type="button"
                  onMouseDown={e => e.preventDefault()}
                  onClick={() => handleSelect(ingredient)}
                  className={css.option}
                >
                  {ingredient.name}
                </button>
              </li>
            ))
          ) : (
            <li className={css.empty}>No ingredients found</li>
          )}
        </ul>
      )}
    </div>
  );
}
