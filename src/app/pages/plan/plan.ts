import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-plan',
  styleUrl: './plan.css',
  templateUrl: './plan.html',
})
export class Plan {
  protected readonly days = 7;
  protected readonly mealsPerDay = 3;
  
}
