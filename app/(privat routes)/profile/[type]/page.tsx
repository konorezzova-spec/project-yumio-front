"use client";

import Container from "@/components/Container/Container";
import ProfileNavigation from "@/components/ProfileNavigation/ProfileNavigation";
import css from "./ProfilePage.module.css";
import { QueryClient, useQuery } from "@tanstack/react-query";
import RecipesList from "@/components/RecipesList/RecipesList";
import { fetchFavorites, fetchOwnRecipes } from "@/lib/api/clientApi";
import { useParams } from "next/navigation";
import Loader from "@/components/Loader/Loader";
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";
import SearchNotFound from "@/components/SearchNotFound/SearchNotFound";

interface ProfilePageProps {
  params: Promise<{ type: string }>;
}

export default function ProfilePage({ params }: ProfilePageProps) {
  const { type } = useParams();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: type === "favorites" ? ["Favorites"] : ["OwnRecipes"],

    queryFn: () =>
      type === "favorites" ? fetchFavorites() : fetchOwnRecipes(),
  });

  return (
    <>
      <ProfileNavigation />
      {data && data.recipes.length > 0 && (
        <RecipesList recipes={data.recipes} />
      )}
      {isLoading && <Loader />}
      {isError && <ErrorMessage message={error.message} />}
      {data && data.recipes.length === 0 && <SearchNotFound />}
    </>
  );
}
