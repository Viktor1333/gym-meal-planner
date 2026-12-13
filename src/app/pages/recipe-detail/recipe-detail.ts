import { Component, inject, input, computed } from '@angular/core';
import { RecipeService } from '../../services/recipe-service';

@Component({
  imports: [],
  selector: 'app-recipe-detail',
  styleUrl: './recipe-detail.css',
  templateUrl: './recipe-detail.html',
})
export class RecipeDetail {
  readonly id = input<string>();
  private readonly recipeService = inject(RecipeService);
  
  protected readonly recipe = computed(() =>
    this.recipeService.recipes.value()?.find(r => r.id ===
      Number(this.id()))
  );
}