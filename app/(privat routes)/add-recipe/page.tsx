import Container from "@/components/Container/Container";
import css from "./AddRecopePage.module.css";
import AddRecipeForm from "@/components/AddRecipeForm/AddRecipeForm";
import { fetchCategories, fetchIngredients } from "@/lib/api/serverApi";

export default async function AddRecipePage() {
  const [categories, ingredients] = await Promise.all([
    fetchCategories(),
    fetchIngredients(),
  ]);
  return (
    <Container className={css.container}>
      <h2>Add Recipe</h2>
      <AddRecipeForm categories={categories} ingredients={ingredients} />
    </Container>
  );
}
