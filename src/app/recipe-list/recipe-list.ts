import { JsonPipe } from '@angular/common';
import { Component, signal, computed } from '@angular/core';
import { MOCK_RECIPES } from './../mock-recipes';
import { RecipeModel } from './../models';
import { RecipeDetail } from './../recipe-detail/recipe-detail';
import { FormsModule } from '@angular/forms';
import { RecipeService } from '../recipe-service';
import { inject } from '@angular/core'; 
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-recipe-list',
  imports: [JsonPipe, RecipeDetail, FormsModule, RouterLink, MatButtonModule],
  templateUrl: './recipe-list.html',
  styleUrls: ['./recipe-list.scss'],
})
export class RecipeList {
  protected readonly recipeService = inject(RecipeService);

  protected readonly allRecipesSignal = this.recipeService.recipes;
  protected readonly selectedRecipe = signal<RecipeModel>(this.allRecipesSignal()[0]);

  protected readonly searchText = signal('');

  protected readonly filteredRecipes = computed(() => {
    const term = this.searchText().toLowerCase();
    const all = this.allRecipesSignal();
    if (!term) {
    return all;
    }
    return all.filter(recipe => recipe.name.toLowerCase().includes(term));
  });
}
