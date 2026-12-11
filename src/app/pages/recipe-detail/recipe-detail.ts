import { Component, input } from '@angular/core';
import { Recipe } from '../../models/recipe';

@Component({
  imports: [],
  selector: 'app-recipe-detail',
  styleUrl: './recipe-detail.css',
  templateUrl: './recipe-detail.html',
})
export class RecipeDetail {
  readonly id = input<string>();
  protected readonly recipe: Recipe = {
    id: 1,
    name: 'Carbonara',
    mealType: 'lunch',
    ingredients: [
      {name: 'Pasta', grams: 200},
      {name: 'Eggs', grams: 20},
      {name: 'Ham', grams: 30},
    ],
    calories: 800,
    protein: 40
  };
}
