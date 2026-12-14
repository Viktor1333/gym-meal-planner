import { Component, signal, inject} from '@angular/core';
import { Ingredient } from '../../models/recipe';
import { form, FormField, min, required } from '@angular/forms/signals';
import { FridgeService } from '../../services/fridge-service';
@Component({
  imports: [FormField],
  selector: 'app-fridge',
  styleUrl: './fridge.css',
  templateUrl: './fridge.html',
})
export class Fridge {
   private readonly fridgeService = inject(FridgeService);
  protected readonly ingredients = this.fridgeService.ingredients;
    protected clear() {
    this.ingredients.set([]);
  }
  protected remove(ingredient: Ingredient) {
  this.ingredients.update(list => list.filter(item => item !== ingredient));
  }

  protected readonly newFood = signal<Ingredient>({name:'', grams: 0});
    protected readonly foodForm = form(this.newFood, food => {
    required(food.name);
    min(food.grams, 1);
  });

  protected add(event: Event) {
  event.preventDefault();
  this.ingredients.update(list => [...list, this.newFood()]);
  this.foodForm().reset({ name: '', grams: 0 });
  }
}
