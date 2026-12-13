import { Component, inject } from '@angular/core';
import { RecipeService } from '../../services/recipe-service';
import { RecipeCard } from '../../components/recipe-card/recipe-card';

@Component({
  imports: [RecipeCard],
  selector: 'app-recipes',
  styleUrl: './recipes.css',
  templateUrl: './recipes.html',
})
export class Recipes {
  private readonly recipeService = inject(RecipeService);
  protected readonly recipes = this.recipeService.recipes;
}