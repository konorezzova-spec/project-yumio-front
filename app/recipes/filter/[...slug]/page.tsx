import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import {
  fetchCategories,
  fetchIngredients,
  fetchRecipes,
} from "@/lib/api/serverApi";
import RecipesClient from "./Recipes.client";
import { Metadata } from "next";
import { Suspense } from "react";
import Loader from "@/components/Loader/Loader";
import { connection } from "next/server";

const SITE_URL = process.env.SITE_URL || "/";

export async function generateMetadata({
  params,
}: MainPageProps): Promise<Metadata> {
  const { slug } = await params;
  return {
    metadataBase: new URL(SITE_URL),
    title: `Category: ${slug[0]}`,
    description: `Recipes filtered by category: ${slug[0]}`,
    openGraph: {
      title: `Category: ${slug[0]}`,
      description: `Recipes filtered by category: ${slug[0]}`,
      url: `${SITE_URL}/recipes/filter/${slug[0]}`,
      siteName: "Yumio",
      images: [
        {
          url: "https://res.cloudinary.com/rvojizer/image/upload/v1793620526/main_picture.jpg.png",
          width: 1200,
          height: 630,
          alt: `Category: ${slug[0]}`,
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `Category: ${slug[0]}`,
      description: `Recipes filtered by category: ${slug[0]}`,
      images: [
        "https://res.cloudinary.com/rvojizer/image/upload/v1793620526/main_picture.jpg.png",
      ],
    },
  };
}

interface MainPageProps {
  params: Promise<{
    slug: string[];
  }>;
  searchParams: Promise<{
    ingredient?: string;
    sortBy?: string;
  }>;
}

export default function MainPage({ params, searchParams }: MainPageProps) {
  return (
    <Suspense fallback={<Loader />}>
      <MainPageContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
async function MainPageContent({ params, searchParams }: MainPageProps) {
  await connection();
  const { slug } = await params;
  const { ingredient, sortBy } = await searchParams;

  const category = slug[0] === "all" ? undefined : slug[0];
  const queryClient = new QueryClient();

  await Promise.all([
    queryClient.query({
      queryKey: ["Categories"],
      queryFn: fetchCategories,
      staleTime: 60 * 60 * 1000,
    }),
    queryClient.query({
      queryKey: ["Ingredients"],
      queryFn: fetchIngredients,
      staleTime: 60 * 60 * 1000,
    }),
    queryClient
      .query({
        queryKey: [
          "Recipes",
          { search: "", page: 1, perPage: 12, category, ingredient, sortBy },
        ],
        queryFn: () =>
          fetchRecipes({
            search: "",
            page: 1,
            perPage: 12,
            category,
            ingredient,
            sortBy,
          }),
      })
      //не дозволяє помилці запиту рецептів зупинити рендеринг серверної сторінки
      .catch(() => undefined),
  ]);

  return (
    <>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <RecipesClient
          category={category}
          // categories={categories}
          // ingredients={ingredients}
          ingredient={ingredient}
          sortBy={sortBy}
        />
      </HydrationBoundary>
    </>
  );
}
