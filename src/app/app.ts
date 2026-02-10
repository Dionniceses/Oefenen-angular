import { Component, signal } from '@angular/core';
import { MOCK_RECIPES } from './../app/mock-recipes';
import { RecipeModel } from './models';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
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
}