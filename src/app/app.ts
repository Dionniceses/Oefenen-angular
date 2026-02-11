import { Component, signal, computed } from '@angular/core';
import { MOCK_RECIPES } from './../app/mock-recipes';
import { RecipeModel } from './models';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  imports: [JsonPipe]
})
export class App {
  protected readonly pageTitle = signal('Smart Recipe Box');
  
  protected readonly recipe = signal<RecipeModel>(MOCK_RECIPES[0]);

  protected firstButtonClick() : void {
    this.recipe.set(MOCK_RECIPES[0]);
  }

  protected secondButtonClick() : void {
    this.recipe.set(MOCK_RECIPES[1]);
  }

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
}