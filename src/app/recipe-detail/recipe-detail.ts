import { Component, input, signal, computed } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { RecipeModel, Ingredient } from '../models';

@Component({
  selector: 'app-recipe-detail',
  imports: [JsonPipe],
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.scss',
})
export class RecipeDetail {
  readonly recipe = input.required<RecipeModel>();

  protected readonly serving = signal<number>(1);

  protected increment() : void {
    this.serving.update(serving => serving + 1);
  }

  protected decrement() : void {
    this.serving.update(serving => serving > 1 ? serving - 1 : serving);
  }
  
  protected readonly adjustedIngredients = computed(() => { 
    return this.recipe().ingredients.map(ingredient => {
      return {
        ...ingredient,
        quantity: ingredient.quantity * this.serving()
      }
    });
  });

  protected formatIngredient(ingredient: Ingredient): string {
    return `${ingredient.quantity} ${ingredient.unit} of ${ingredient.name}`;
  }

  
  
}
