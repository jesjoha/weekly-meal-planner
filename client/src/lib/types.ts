export type Ingredient = {
    id: number;
    name: string;
    category: string;
};

export type NewIngredient = Omit<Ingredient, 'id'>;

export type Recipe = {
    id: number;
    name: string;
    instructions: string;
    defaultServings: number;
    prepMinutes: number;
};

export type NewRecipe = Omit<Recipe, 'id'>;