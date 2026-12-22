import { create } from "zustand";
import { FormValues } from "../../components/AddRecipeForm/AddRecipeForm";
import { persist } from "zustand/middleware";

interface RecipeDraftStore {
  draft: FormValues;
  //передаю повний об'єкт рецепта
  setDraft: (recipe: FormValues) => void;
  //оновлюю окремі поля форми
  updateDraft: (data: Partial<FormValues>) => void;
  clearDraft: () => void;
  hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
}

const initialDraft: FormValues = {
  title: "",
  category: "",
  area: "",
  instructions: "",
  description: "",
  time: "",
  calories: "",
  ingredientId: "",
  amount: "",
  ingredients: [],
};

export const useRecipeStore = create<RecipeDraftStore>()(
  persist(
    set => ({
      draft: initialDraft,
      hasHydrated: false,
      //передаю повний об'єкт рецепта
      setDraft: recipe => set(() => ({ draft: recipe })),
      //оновлюю окремі поля форми
      updateDraft: data =>
        set(state => ({
          draft: {
            ...state.draft,
            ...data,
          },
        })),
      clearDraft: () =>
        set({
          draft: {
            ...initialDraft,
            ingredients: [],
          },
        }),
      setHasHydrated: state => set({ hasHydrated: state }),
    }),
    {
      // Ключ у localStorage
      name: "recipe-draft",
      // Зберігаємо лише властивість draft
      partialize: state => ({ draft: state.draft }),
      onRehydrateStorage: () => state => {
        state?.setHasHydrated(true);
      },
    }
  )
);
