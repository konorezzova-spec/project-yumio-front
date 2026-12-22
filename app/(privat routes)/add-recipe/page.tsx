import Container from "@/components/Container/Container";
import css from "./AddRecopePage.module.css";
import AddRecipeForm from "@/components/AddRecipeForm/AddRecipeForm";
import { fetchCategories, fetchingredients } from "@/lib/api/serverApi";

export default async function AddRecipePage() {
  const [categories, ingredients] = await Promise.all([
    fetchCategories(),
    fetchingredients(),
  ]);
  return (
    <Container className={css.container}>
      <h2>Add Recipe</h2>
      <AddRecipeForm categories={categories} ingredients={ingredients} />
    </Container>
  );
}
