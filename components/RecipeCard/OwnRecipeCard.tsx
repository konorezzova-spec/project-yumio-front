import { Recipe } from "@/types/recipe";
import css from "./RecipeCard.module.css";
import Image from "next/image";
import clock from "/public/clock.svg";
import { useRouter } from "next/navigation";
import DeleteButton from "../DeleteButton/DeleteButton";

interface RecipeItemProps {
  item: Recipe;
}

export default function RecipeCard({ item }: RecipeItemProps) {
  const router = useRouter();
  const handleClick = () => {
    router.push(`/recipes/${item._id}`, { scroll: true });
  };
  return (
    <>
      <li className={css.recipe_container}>
        <div className={css.image_container}>
          <Image
            src={
              item.thumb ||
              "https://res.cloudinary.com/rvojizer/image/upload/v1793553598/Default_dish.webp"
            }
            alt="Recipe image"
            className={css.image}
            fill
            sizes="(min-width: 1440px) 25vw, (min-width: 768px) 50vw, 100vw"
          ></Image>
        </div>
        <div className={css.title}>
          <h3>{item.title}</h3>
          <div className={css.time}>
            <Image
              src={clock}
              className={css.svg}
              alt="timer"
              width={24}
              height={24}
            ></Image>
            {item.time}
          </div>
        </div>

        <p className={css.description}>{item.description}</p>
        <p className={css.description}>{item.area ? item.area : "No area"} </p>

        <div className={css.btn_group}>
          <button
            className={css.button_more}
            type="button"
            onClick={handleClick}
          >
            Learn more
          </button>
          <DeleteButton key={item._id} recipeId={item._id} />
        </div>
      </li>
    </>
  );
}
