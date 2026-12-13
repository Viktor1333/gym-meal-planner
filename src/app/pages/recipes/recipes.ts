import { Component,inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RecipeService } from '../../services/recipe-service';
@Component({
  imports: [RouterLink],
  selector: 'app-recipes',
  styleUrl: './recipes.css',
  templateUrl: './recipes.html',
})
export class Recipes {
  private readonly recipeService = inject(RecipeService);
  protected readonly recipes = this.recipeService.recipes;
}