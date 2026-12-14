import { Service, effect, signal } from '@angular/core';
import { Ingredient } from '../models/recipe';

@Service()
export class FridgeService {
  readonly ingredients = signal<Ingredient[]>(this.load());

  constructor() {
    effect(() => {
      localStorage.setItem('fridge', JSON.stringify(this.ingredients()));
    });
  }

  private load(): Ingredient[] {
    const saved = localStorage.getItem('fridge');
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      { name: 'rice', grams: 300 },
      { name: 'chicken breast', grams: 350 },
    ];
  }
}
