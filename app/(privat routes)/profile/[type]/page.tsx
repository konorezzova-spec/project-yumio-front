"use client";

import Container from "@/components/Container/Container";
import css from "./ProfilePage.module.css";
import ProfileNavigation from "@/components/ProfileNavigation/ProfileNavigation";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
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
import LoadMoreBtn from "@/components/LoadMoreBtn/LoadMoreBtn";
import { Recipe } from "@/types/recipe";

export default function ProfilePage() {
  const { type } = useParams<{ type: string }>();
  const searchParams = useSearchParams();
  const category = searchParams.get("category") ?? "";
  const ingredient = searchParams.get("ingredient") ?? "";
  const sortBy = searchParams.get("sortBy") ?? "";

  const { data: categories } = useQuery({
    queryKey: ["Categories"],
    queryFn: fetchCategories,
  });

  const { data: ingredients } = useQuery({
    queryKey: ["Ingredients"],
    queryFn: fetchIngredients,
  });

  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: [
      type === "favorites"
        ? ["Favorites", { page: 1, perPage: 12, category, ingredient, sortBy }]
        : ["OwnRecipes", { page: 1, perPage: 12 }],
    ],
    initialPageParam: 1,
    retry: 1,
    queryFn: ({ pageParam }) =>
      type === "favorites"
        ? fetchFavorites({
            page: pageParam,
            perPage: 12,
            category,
            ingredient,
            sortBy,
          })
        : fetchOwnRecipes({ page: pageParam, perPage: 12 }),
    getNextPageParam: lastPage =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
  });

  // Усі завантажені
  const recipes: Recipe[] = data?.pages.flatMap(page => page.recipes) ?? [];
  // Усі існуючі
  const totalItems = data?.pages[0]?.totalItems ?? 0;

  return (
    <Container className={css.section}>
      <ProfileNavigation />
      {data && categories && ingredients && type === "favorites" && (
        <Filters
          total={totalItems}
          categories={categories}
          ingredients={ingredients}
          currentCategory={category}
        />
      )}
      {recipes.length > 0 && <RecipesList recipes={recipes} type={type} />}
      {hasNextPage && (
        <LoadMoreBtn
          fetchNextPage={fetchNextPage}
          isFetchingNextPage={isFetchingNextPage}
        />
      )}
      {isLoading && <Loader />}
      {isError && <ErrorMessage message={error.message} />}
      {recipes.length === 0 && <SearchNotFound />}
    </Container>
  );
}
