import { JsonPipe } from '@angular/common';
import { Component, signal, computed } from '@angular/core';
import { MOCK_RECIPES } from './../mock-recipes';
import { RecipeModel } from './../models';
import { RecipeDetail } from './../recipe-detail/recipe-detail';

@Component({
  selector: 'app-recipe-list',
  imports: [JsonPipe, RecipeDetail],
  templateUrl: './recipe-list.html',
  styleUrls: ['./recipe-list.scss'],
})
export class RecipeList {
readonly recipe = signal<RecipeModel>(MOCK_RECIPES[0]);

  protected firstButtonClick() : void {
    this.recipe.set(MOCK_RECIPES[0]);
  }

  protected secondButtonClick() : void {
    this.recipe.set(MOCK_RECIPES[1]);
  }
}
