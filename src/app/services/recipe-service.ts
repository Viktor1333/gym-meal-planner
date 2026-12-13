import { Service } from '@angular/core';
import { Recipe } from '../models/recipe';
import { httpResource } from '@angular/common/http';
@Service()
export class RecipeService {
  readonly recipes = httpResource<Recipe[]>(() =>
        '/data/recipes.json'
);
}
