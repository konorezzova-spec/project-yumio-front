"use client";

import { deleteRecipe } from "@/lib/api/clientApi";
import { useAuthStore } from "@/lib/store/authStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";
import css from "./DeleteButton.module.css";
import Loader from "../Loader/Loader";
import ErrorWhileSaving from "../ErrorWhileSaving/ErrorWhileSaving";

type DeleteButtonProps = {
  recipeId: string;
};

export default function DeleteButton({ recipeId }: DeleteButtonProps) {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const [showError, setShowError] = useState(false);

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: () => deleteRecipe(recipeId),
    onSuccess: async () => {
      // Інвалідуємо кеш TanStack Query та оновлюємо активні запити
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["Recipes"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["Favorites"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["OwnRecipes"],
        }),
      ]);
      toast.success("Рецепт успішно видалено");
      // Оновлюємо серверні компоненти Next.js
      // router.refresh();
    },

    onError: () => {
      toast.error("Не вдалося видалити рецепт");
    },
  });

  const handleClick = () => {
    if (!isAuthenticated) {
      setShowError(true);
      return;
    }
    mutate();
  };
  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={css.button}
        disabled={isPending}
      >
        <svg className={css.icon} width="24" height="24" aria-hidden="true">
          <use href="/symbol-defs.svg#trash-can" />
        </svg>
      </button>

      {isPending && <Loader />}
      {showError && <ErrorWhileSaving onClose={() => setShowError(false)} />}
    </>
  );
}
