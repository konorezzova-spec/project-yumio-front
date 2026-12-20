import Container from "@/components/Container/Container";
import css from "./AddRecopePage.module.css";
import AddRecipeForm from "@/components/AddRecipeForm/AddRecipeForm";

export default function AddRecipePage() {
  return (
    <Container className={css.container}>
      <h2>Add Recipe</h2>
      <AddRecipeForm />
    </Container>
  );
}
