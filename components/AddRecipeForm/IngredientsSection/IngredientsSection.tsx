"use client";

import { Ingredient } from "@/types/recipe";
import { FieldArray, useFormikContext } from "formik";
import { FormValues } from "../AddRecipeForm";
import FormikField from "../FormikField";
import css from "./IngredientsSection.module.css";
import { useState } from "react";
import AutoSearch from "./AutoSearch";

interface IngredientsSectionProps {
  ingredientsList: Ingredient[];
}

export default function IngredientsSection({
  ingredientsList,
}: IngredientsSectionProps) {
  const { values, setFieldValue } = useFormikContext<FormValues>();

  //   const selectedIngredient = ingredientsList.find(
  //     ingredient => ingredient._id === values.ingredientId
  //   );
  const [selectedIngredient, setSelectedIngredient] =
    useState<Ingredient | null>(null);
  const [autocompleteKey, setAutocompleteKey] = useState(0);
  return (
    <section className={css.section}>
      <h3>Ingredients</h3>
      <div className={css.inputs}>
        {/* <FormikSelect
          name="ingredientId"
          label="Name"
          options={ingredientsList.map(ingredient => ({
            value: ingredient._id,
            label: ingredient.name,
          }))}
          placeholder="Ingredient"
          className={css.select}
        /> */}
        <AutoSearch
          key={autocompleteKey}
          ingredients={ingredientsList}
          onSelect={setSelectedIngredient}
        />

        <FormikField
          name="amount"
          label="Amount"
          placeholder="100 g"
          className={css.input}
        />
      </div>

      <FieldArray name="ingredients">
        {({ push, remove }) => (
          <>
            <button
              type="button"
              className={css.button}
              onClick={() => {
                if (!selectedIngredient || !values.amount.trim()) {
                  return;
                }

                push({
                  id: selectedIngredient._id,
                  measure: values.amount.trim(),
                });

                // setFieldValue("ingredientId", "");
                // setFieldValue("amount", "");
                setSelectedIngredient(null);
                setAutocompleteKey(key => key + 1);
                setFieldValue("amount", "");
              }}
            >
              Add new ingredient
            </button>

            {values.ingredients.length > 0 && (
              <table className={css.ingredients_table}>
                <thead>
                  <tr>
                    <th scope="col">Name:</th>
                    <th scope="col">Amount:</th>
                    <th scope="col"></th>
                  </tr>
                </thead>

                <tbody>
                  {values.ingredients.map((ingredient, index) => {
                    const ingredientInfo = ingredientsList.find(
                      item => item._id === ingredient.id
                    );

                    return (
                      <tr key={`${ingredient.id}-${index}`}>
                        <td>{ingredientInfo?.name ?? "Unknown ingredient"}</td>

                        <td>{ingredient.measure}</td>

                        <td>
                          <button
                            type="button"
                            onClick={() => remove(index)}
                            aria-label={`Remove ${ingredientInfo?.name}`}
                          >
                            <svg
                              className={css.icon}
                              width="24"
                              height="24"
                              aria-hidden="true"
                            >
                              <use href="/symbol-defs.svg#trash-can" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </>
        )}
      </FieldArray>
    </section>
  );
}
