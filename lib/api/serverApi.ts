import { cookies } from "next/headers";
import { nextServer } from "./api";
import {
  RecipeId,
  type RecipesHttpResponse,
  type fetchParams,
} from "./clientApi";
import { Category, Ingredient, Recipe } from "@/types/recipe";
import { User } from "@/types/user";

export const fetchRecipes = async (
  fetchParams: fetchParams
): Promise<RecipesHttpResponse> => {
  // Дістаємо поточні cookie
  const cookieStore = await cookies();
  const res = await nextServer.get<RecipesHttpResponse>("/recipes", {
    params: fetchParams,
    headers: {
      // передаємо кукі далі
      Cookie: cookieStore.toString(),
    },
  });
  return res.data;
};

//Це дозволить повторно використати результат однакового виклику під час одного серверного рендерингу.
import { cache } from "react";

export type RecipeWithFavoriteStatus = Recipe & {
  isFavorite: boolean;
};
export const fetchRecipeById = cache(
  async (id: RecipeId): Promise<RecipeWithFavoriteStatus> => {
    // Дістаємо поточні cookie
    const cookieStore = await cookies();
    const res = await nextServer.get<RecipeWithFavoriteStatus>(
      `/recipes/${id}`,
      {
        headers: {
          // передаємо кукі далі
          Cookie: cookieStore.toString(),
        },
      }
    );
    return res.data;
  }
);

export const checkServerSession = async () => {
  // Дістаємо поточні cookie
  const cookieStore = await cookies();
  const res = await nextServer.post("/auth/session", null, {
    headers: {
      // передаємо кукі далі
      Cookie: cookieStore.toString(),
    },
  });
  // Повертаємо повний респонс, щоб proxy мав доступ до нових cookie
  return res;
};

export const getMe = async () => {
  const cookieStore = await cookies();
  const { data } = await nextServer.get<User>("/users/me", {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return data;
};

export const fetchCategories = async (): Promise<Category[]> => {
  const { data } = await nextServer.get<Category[]>("/categories");
  return data;
};

export const fetchIngredients = async (): Promise<Ingredient[]> => {
  const { data } = await nextServer.get<Ingredient[]>("/ingredients");
  return data;
};

export const fetchFavorites = async (
  fetchParams: fetchParams
): Promise<Recipe[]> => {
  const cookieStore = await cookies();
  const { data } = await nextServer.get<Recipe[]>("/favorites", {
    params: fetchParams,
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return data;
};
