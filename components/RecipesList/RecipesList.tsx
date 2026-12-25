import css from "./RecipesList.module.css";
import { Recipe } from "@/types/recipe";
import RecipeCard from "../RecipeCard/RecipeCard";
import OwnRecipeCard from "../RecipeCard/OwnRecipeCard";

type ResipesListProps = {
  recipes: Recipe[];
  type?: string;
};

export default function RecipesList({ recipes, type }: ResipesListProps) {
  return (
    <section className={css.recipes_container}>
      <ul className={css.list}>
        {type === "own"
          ? recipes.map(recipe => (
              <OwnRecipeCard key={recipe._id} item={recipe} />
            ))
          : recipes.map(recipe => (
              <RecipeCard key={recipe._id} item={recipe} />
            ))}
      </ul>
    </section>
  );
}
