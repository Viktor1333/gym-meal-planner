export interface Recipe {
    id: number;
    name: string;
    mealType: string;
    ingredients: Ingredient[];
    calories: number;
    protein: number;

}
export interface Ingredient{
    name: string;
    grams: number;
}
