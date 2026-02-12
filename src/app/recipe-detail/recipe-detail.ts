import { Component, input, signal, computed, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { RecipeModel, Ingredient } from '../models';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RecipeService } from '../recipe-service';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-recipe-detail',
  standalone: true,
  imports: [JsonPipe, RouterLink, MatButtonModule],
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.scss',
})
export class RecipeDetail {
  protected readonly route = inject(ActivatedRoute);
  protected readonly recipeService = inject(RecipeService); 

  protected readonly recipeId = signal<number | undefined>(undefined);
  protected readonly recipe = signal<RecipeModel | undefined>(undefined);

  constructor() {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      const id = idParam ? Number(idParam) : undefined;

      if (id !== undefined && !isNaN(id)) {
        this.recipeId.set(id);
        const foundRecipe = this.recipeService.getRecipeById(id);
        this.recipe.set(foundRecipe);
      } else {
        this.recipeId.set(undefined); 
        this.recipe.set(undefined); 
      }
    });
  }

  protected readonly serving = signal<number>(1);

  protected increment() : void {
    this.serving.update(serving => serving + 1);
  }

  protected decrement() : void {
    this.serving.update(serving => serving > 1 ? serving - 1 : serving);
  }
  
  protected readonly adjustedIngredients = computed(() => { 
    const currentRecipe = this.recipe();
    if (!currentRecipe) {
      return [];
    }
    return currentRecipe.ingredients.map(ingredient => {  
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
