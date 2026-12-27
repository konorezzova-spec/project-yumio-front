import Image from "next/image";
import Container from "../Container/Container";
import css from "./RecipeDetails.module.css";
import FavoriteButton from "@/components/FavoriteButton/FavoriteButton";
import { RecipeWithFavoriteStatus } from "@/lib/api/serverApi";

interface RecipeDetailsProps {
  recipe: RecipeWithFavoriteStatus;
  recipeIngredients: {
    _id: string;
    name: string | undefined;
    measure: string;
  }[];
}

export default function RecipeDetails({
  recipe,
  recipeIngredients,
}: RecipeDetailsProps) {
  return (
    <Container className={css.container}>
      <div className={css.title_container}>
        <div className={css.image_container}>
          <Image
            src={
              recipe.thumb ||
              "https://res.cloudinary.com/rvojizer/image/upload/v1793553598/Default_dish.webp"
            }
            alt="Recipe image"
            className={css.image}
            fill
            loading="eager"
            sizes="(min-width: 1440px) 100vw, (min-width: 768px)100vw, 100vw"
          ></Image>
        </div>
        <h1>{recipe.title}</h1>
      </div>
      <div className={css.info}>
        <div className={css.gen_info_wrapper}>
          <div className={css.gen_info}>
            <h4>General informations</h4>
            <ul className={css.gen_info_list}>
              <li className={css.gen_info_item}>
                <span>Category: </span> {recipe.category} min
              </li>
              <li className={css.gen_info_item}>
                <span>Cooking time: </span>
                {recipe.time} minutes
              </li>
              <li className={css.gen_info_item}>
                <span>Caloric content: </span>-
              </li>
            </ul>
          </div>

          <FavoriteButton
            // Коли сервер поверне нове isFavorite, зміниться key, і React створить компонент заново з актуальним початковим значенням.
            key={`${recipe._id}-${recipe.isFavorite}`}
            recipeId={recipe._id}
            initialIsFavorite={recipe.isFavorite}
            className={css.favorite_button}
          >
            {recipe.isFavorite ? "Unsave" : "Save"}
            <svg
              className={`${css.icon} ${recipe.isFavorite ? css.icon_saved : ""}`}
              width="14"
              height="18"
              aria-hidden="true"
            >
              <use href="/symbol-defs.svg#favorite" />
            </svg>
          </FavoriteButton>
        </div>

        <ul className={css.more}>
          <li className={css.more_item}>
            <h4>About recipe</h4>
            <p>{recipe.description}</p>
          </li>
          <li className={css.more_item}>
            <h4>Ingredients:</h4>
            <ul>
              {recipeIngredients.map(item => (
                <li key={item._id} className={css.ingredient}>
                  • {item.name} — {item.measure}
                </li>
              ))}
            </ul>
          </li>
          <li className={css.more_item}>
            <h4>Preparation Steps:</h4>
            <p>{recipe.instructions}</p>
          </li>
        </ul>
      </div>
    </Container>
  );
}
