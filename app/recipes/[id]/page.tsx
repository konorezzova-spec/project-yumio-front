import { fetchingredients, fetchRecipeById } from "@/lib/api/serverApi";
import type { Metadata } from "next";
import NotFound from "@/app/(privat routes)/profile/not-found";
import RecipeDetails from "@/components/RecipeDetails/RecipeDetails";

export const instant = false;
const SITE_URL = process.env.SITE_URL || "/";

interface RecipePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: RecipePageProps): Promise<Metadata> {
  const { id } = await params;

  const recipe = await fetchRecipeById(id);

  return {
    title: `${recipe.title} | Yumio`,
    description: recipe.description.slice(0, 100),
    openGraph: {
      title: recipe.title,
      description: recipe.description,
      url: `${SITE_URL}/recipes/${id}`,
      images: [
        {
          url: recipe.thumb,
          width: 1200,
          height: 630,
          alt: recipe.title,
        },
      ],
    },
  };
}

export default async function RecipeViewPage({ params }: RecipePageProps) {
  const { id } = await params;

  const [recipe, ingredients] = await Promise.all([
    fetchRecipeById(id),
    fetchingredients(),
  ]);

  if (!recipe) return <NotFound />;

  const ingredientsMap = new Map(
    ingredients.map(item => [item._id, item.name])
  );

  const recipeIngredients = recipe.ingredients.map(item => ({
    _id: item.id,
    name: ingredientsMap.get(item.id),
    measure: item.measure,
  }));

  return (
    <RecipeDetails recipe={recipe} recipeIngredients={recipeIngredients} />
  );
}
