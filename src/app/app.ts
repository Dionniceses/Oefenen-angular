import { Component, signal, computed } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { RecipeList } from './recipe-list/recipe-list';

@Component({
  selector: 'app-root', 
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  imports: [JsonPipe, RecipeList],
})
export class App {
  protected readonly pageTitle = signal('Smart Recipe Box'); 
}