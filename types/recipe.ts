export interface Recipe {
  _id: string;
  title: string;
  category: string;
  owner: string;
  area: string;
  instructions: string;
  description: string;
  thumb: string;
  time: number;
  calories: number | null;
  ingredients: {
    id: string;
    measure: string;
  }[];
  createdAt: Date;
  updatedAt: Date;
  isFavorite: boolean;
  favoritesCount: number;
}

export interface Ingredient {
  _id: string;
  name: string;
  desc: string;
  img: string;
}

export interface Category {
  _id: string;
  name: string;
}
