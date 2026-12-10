import { Routes } from '@angular/router';
import { Fridge } from './pages/fridge/fridge';
import { Plan } from './pages/plan/plan';
import { Recipes } from './pages/recipes/recipes';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
    {path: 'fridge', component: Fridge},
    {path: 'plan', component: Plan},
    {path: 'recipes', component: Recipes},
    { path: '', redirectTo: 'fridge', pathMatch: 'full' },
    { path: '**', component: NotFound }
];
