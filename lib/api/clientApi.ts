import { Category, Ingredient, Recipe } from "@/types/recipe";
import { nextServer } from "./api";
import { User } from "@/types/user";

export type RecipeId = Recipe["_id"];

export interface fetchParams {
  search?: string;
  page: number;
  perPage: number;
  category?: string;
  ingredient?: string;
  sortBy?: string;
}
export interface RecipesHttpResponse {
  recipes: Recipe[];
  page: number;
  perPage: number;
  totalPages: number;
  totalItems: number;
}

// має виконувати запит для отримання колекції загальних рецептів із сервера.

export const fetchRecipes = async (
  fetchParams: fetchParams
): Promise<RecipesHttpResponse> => {
  const { data } = await nextServer.get<RecipesHttpResponse>("/recipes", {
    params: fetchParams,
  });
  return data;
};

// має виконувати запит для створення нового рецепта на сервері. Приймає вміст рецептa, повертає новий рецепт

export type CreateRecipeParams = Pick<
  Recipe,
  | "title"
  | "category"
  // | "area"
  | "instructions"
  | "description"
  | "time"
  | "calories"
  | "ingredients"
>;

export const createRecipe = async (
  recipe: CreateRecipeParams,
  photo?: File | null
): Promise<Recipe> => {
  const formData = new FormData();

  formData.append("title", recipe.title);
  formData.append("category", String(recipe.category));
  // formData.append("area", String(recipe.area));
  formData.append("instructions", String(recipe.instructions));
  formData.append("description", recipe.description);
  formData.append("time", String(recipe.time));
  if (recipe.calories !== null && recipe.calories !== undefined) {
    formData.append("calories", String(recipe.calories));
  }
  formData.append("ingredients", JSON.stringify(recipe.ingredients));

  if (photo) {
    formData.append("thumb", photo);
  }

  const { data } = await nextServer.post("/me/recipes", formData);

  return data;
};

// має виконувати запит для видалення рецепту за заданим ідентифікатором. Приймає ID рецепта та повертає інформацію про видалений рецепт у відповіді.

export const deleteRecipe = async (id: RecipeId): Promise<Recipe> => {
  const response = await nextServer.delete<Recipe>(`/me/recipes/delete/${id}`);
  return response.data;
};

type RecipeWithFavoriteStatus = Recipe & {
  isFavorite: boolean;
};

export const fetchRecipeById = async (
  id: RecipeId
): Promise<RecipeWithFavoriteStatus> => {
  const response = await nextServer.get<RecipeWithFavoriteStatus>(
    `/recipes/${id}`
  );
  return response.data;
};

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export const fetchCategories = async (): Promise<Category[]> => {
  const { data } = await nextServer.get<Category[]>("/categories");
  return data;
};

export const fetchIngredients = async (): Promise<Ingredient[]> => {
  const { data } = await nextServer.get<Ingredient[]>("/ingredients");
  return data;
};

export const register = async (data: RegisterRequest) => {
  const res = await nextServer.post<User>("/auth/register", data);
  return res.data;
};

export interface LoginRequest {
  email: string;
  password: string;
}

export const login = async (data: LoginRequest) => {
  const res = await nextServer.post<User>("/auth/login", data);
  return res.data;
};

type CheckSessionRequest = {
  success: boolean;
};

export const checkSession = async () => {
  const res = await nextServer.post<CheckSessionRequest>("/auth/session");
  return res.data.success;
};

export const logout = async (): Promise<void> => {
  await nextServer.post("/auth/logout");
};

export const getMe = async () => {
  const { data } = await nextServer.get<User>("/users/me");
  return data;
};

export type UpdateUserRequest = {
  name?: string;
  avatar?: string;
};

export const updateMe = async (payload: UpdateUserRequest) => {
  const res = await nextServer.put<User>("/auth/me", payload);
  return res.data;
};

export const uploadImage = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await nextServer.post("/upload", formData);
  return data.url;
};

type FavoriteResponse = {
  message: string;
  favoritesCount: number;
};

export const addToFavorites = async (
  recipeId: string
): Promise<FavoriteResponse> => {
  const { data } = await nextServer.post(`/favorites/${recipeId}`);

  return data;
};

export const fetchFavorites = async (
  fetchParams: fetchParams
): Promise<RecipesHttpResponse> => {
  const { data } = await nextServer.get<RecipesHttpResponse>("/favorites", {
    params: fetchParams,
  });
  return data;
};

export type RemoveFavoritesResponse = {
  message: string;
  favoritesCount: number;
};
export const removeFromFavorites = async (
  id: RecipeId
): Promise<RemoveFavoritesResponse> => {
  const { data } = await nextServer.delete<RemoveFavoritesResponse>(
    `/favorites/${id}`
  );
  return data;
};

export const fetchOwnRecipes = async (
  fetchParams: fetchParams
): Promise<RecipesHttpResponse> => {
  const { data } = await nextServer.get<RecipesHttpResponse>("/me/recipes", {
    params: fetchParams,
  });
  return data;
};
