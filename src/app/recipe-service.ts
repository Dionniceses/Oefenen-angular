import { Injectable, signal } from '@angular/core';
import { MOCK_RECIPES } from './mock-recipes';
import { RecipeModel } from './models';

@Injectable({
  providedIn: 'root',
})
export class RecipeService { 
    readonly recipes = signal<RecipeModel[]>(MOCK_RECIPES);

    getRecipeById(id: number): RecipeModel | undefined {
        return this.recipes().find(recipe => recipe.id === id);
    }

    addRecipe(newRecipe: RecipeModel): void {
        this.recipes.update(recipes => [...recipes, newRecipe]);
    }

    generateNextId(): number {
        const currentMaxId = Math.max(...this.recipes().map(r => r.id ));
        return currentMaxId + 1;
    }
}
