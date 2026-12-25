"use client";

import { useAuthStore } from "@/lib/store/authStore";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { addToFavorites, removeFromFavorites } from "@/lib/api/clientApi";
import toast from "react-hot-toast";
import ErrorWhileSaving from "../ErrorWhileSaving/ErrorWhileSaving";
import Loader from "../Loader/Loader";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

type Props = {
  recipeId: string;
  initialIsFavorite?: boolean;
  children: React.ReactNode;
  className: string;
};

export default function FavoriteButton({
  recipeId,
  initialIsFavorite = false,
  className,
  children,
}: Props) {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const [showError, setShowError] = useState(false);
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: (action: "add" | "remove") => {
      return action === "add"
        ? addToFavorites(recipeId)
        : removeFromFavorites(recipeId);
    },
    onSuccess: async data => {
      toast.success(data.message);

      // Інвалідуємо кеш TanStack Query та оновлюємо активні запити
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["Recipes"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["Favorites"],
        }),
      ]);
      // Оновлюємо серверні компоненти Next.js
      router.refresh();
    },

    onError: () => {
      toast.error("Не вдалося додати рецепт до улюблених");
    },
  });

  const handleClick = () => {
    if (!isAuthenticated) {
      setShowError(true);
      return;
    }

    mutate(initialIsFavorite ? "remove" : "add");
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={className}
        disabled={isPending}
        aria-pressed={initialIsFavorite}
      >
        {children}
      </button>

      {isPending && <Loader />}
      {showError && <ErrorWhileSaving onClose={() => setShowError(false)} />}
    </>
  );
}
