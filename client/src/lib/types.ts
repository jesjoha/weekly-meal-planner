export type Ingredient = {
    id: number;
    name: string;
    category: string;
};

export type Recipe = {
    id: number;
    name: string;
    instructions: string;
    defaultServings: number;
    prepMinutes: number;
};