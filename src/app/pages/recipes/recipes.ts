import { Component, computed, inject, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { RecipeService } from '../../services/recipe-service';
import { RecipeCard } from '../../components/recipe-card/recipe-card';

@Component({
  imports: [RecipeCard, FormField],
  selector: 'app-recipes',
  styleUrl: './recipes.css',
  templateUrl: './recipes.html',
})
export class Recipes {
  private readonly recipeService = inject(RecipeService);
  protected readonly recipes = this.recipeService.recipes;

  protected readonly filters = signal({ search: '', mealType: '' });
  protected readonly filterForm = form(this.filters);

  protected readonly filteredRecipes = computed(() => {
    const search = this.filters().search.trim().toLowerCase();
    const mealType = this.filters().mealType;

    return this.recipes.value()?.filter(recipe =>
      recipe.name.toLowerCase().includes(search) &&
      (mealType === '' || recipe.mealType === mealType)
    );
  });
}
