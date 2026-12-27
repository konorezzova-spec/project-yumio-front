"use client";

import Container from "@/components/Container/Container";
import css from "./ProfilePage.module.css";
import ProfileNavigation from "@/components/ProfileNavigation/ProfileNavigation";
import { useQuery } from "@tanstack/react-query";
import RecipesList from "@/components/RecipesList/RecipesList";
import {
  fetchCategories,
  fetchFavorites,
  fetchIngredients,
  fetchOwnRecipes,
} from "@/lib/api/clientApi";
import { useParams, useSearchParams } from "next/navigation";
import Loader from "@/components/Loader/Loader";
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";
import SearchNotFound from "@/components/SearchNotFound/SearchNotFound";
import Filters from "@/components/Filters/Filters";

export default function ProfilePage() {
  const { type } = useParams<{ type: string }>();
  const searchParams = useSearchParams();
  const category = searchParams.get("category") ?? "";
  const ingredient = searchParams.get("ingredient") ?? "";

  const { data: categories } = useQuery({
    queryKey: ["Categories"],
    queryFn: fetchCategories,
  });

  const { data: ingredients } = useQuery({
    queryKey: ["Ingredients"],
    queryFn: fetchIngredients,
  });

  const { data, isLoading, isError, error } = useQuery({
    queryKey:
      type === "favorites"
        ? ["Favorites", { page: 1, perPage: 12, category, ingredient }]
        : ["OwnRecipes"],

    queryFn: () =>
      type === "favorites"
        ? fetchFavorites({ page: 1, perPage: 12, category, ingredient })
        : fetchOwnRecipes(),
  });

  return (
    <Container className={css.section}>
      <ProfileNavigation />
      {data && categories && ingredients && type === "favorites" && (
        <Filters
          total={data.totalItems}
          categories={categories}
          ingredients={ingredients}
          currentCategory={category}
        />
      )}
      {data && data.recipes.length > 0 && (
        <RecipesList recipes={data.recipes} type={type} />
      )}
      {isLoading && <Loader />}
      {isError && <ErrorMessage message={error.message} />}
      {data && data.recipes.length === 0 && <SearchNotFound />}
    </Container>
  );
}
