"use client";

import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import SearchBox from "@/components/SearchBox/SearchBox";
import Loader from "@/components/Loader/Loader";
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";
import {
  fetchRecipes,
  fetchCategories,
  fetchIngredients,
} from "@/lib/api/clientApi";
import Pagination from "@/components/Pagination/Pugination";
import Filters from "@/components/Filters/Filters";
import RecipesList from "@/components/RecipesList/RecipesList";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import SearchNotFound from "@/components/SearchNotFound/SearchNotFound";
import Container from "@/components/Container/Container";

interface RecipesClientProps {
  category: undefined | string;
  ingredient?: string;
  sortBy?: string;
  // categories: Category[];
  // ingredients: Ingredient[];
}

export default function RecipesClient({
  category,
  // categories,
  // ingredients,
  ingredient,
  sortBy,
}: RecipesClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search") ?? "";
  const [currentPage, setCurrentPage] = useState(1);

  const { data: categories } = useQuery({
    queryKey: ["Categories"],
    queryFn: fetchCategories,
  });

  const { data: ingredients } = useQuery({
    queryKey: ["Ingredients"],
    queryFn: fetchIngredients,
  });

  const { data, error, isLoading, isError, isSuccess } = useQuery({
    queryKey: [
      "Recipes",
      { search: searchQuery, page: currentPage, category, ingredient, sortBy },
    ],
    queryFn: () =>
      fetchRecipes({
        search: searchQuery,
        page: currentPage,
        perPage: 12,
        category,
        ingredient,
        sortBy,
      }),
    enabled: true,
    retry: 1,
    placeholderData: keepPreviousData,
  });

  const updateSearchQuery = (search: string) => {
    setCurrentPage(1);

    const params = new URLSearchParams(searchParams.toString());

    if (search) {
      params.set("search", search);
    } else {
      params.delete("search");
    }

    router.replace(`${pathname}?${params.toString()}`);
  };

  const totalPages = data?.totalPages ?? 0;

  return (
    <>
      <SearchBox onSubmit={updateSearchQuery} />
      <Container>
        {isSuccess && categories && ingredients && (
          <Filters
            total={data.totalItems}
            categories={categories}
            currentCategory={category}
            ingredients={ingredients}
            setCurrentPage={setCurrentPage}
          />
        )}
        {data && data.recipes.length > 0 && (
          <RecipesList recipes={data.recipes} />
        )}

        {isSuccess && totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}
      </Container>
      {isLoading && <Loader />}
      {isError && <ErrorMessage message={error.message} />}
      {data && data.recipes.length === 0 && <SearchNotFound />}
    </>
  );
}
