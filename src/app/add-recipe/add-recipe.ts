import { Component, inject } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators, FormBuilder } from '@angular/forms';
import { RecipeService } from '../recipe-service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-add-recipe',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './add-recipe.html',
  styleUrl: './add-recipe.scss',
})
export class AddRecipe {
  protected readonly recipeService = inject(RecipeService);
  protected readonly router = inject(Router);
  protected addRecipeForm!: FormGroup;
  private fb = inject(FormBuilder);

  constructor() {
    this.addRecipeForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      imgUrl: ['', Validators.required],
      isFavorite: [false],
      ingredients: this.fb.array([
        this.createIngredientFormGroup()
      ])
    });
  } 

  get ingredients(): FormArray {
    return this.addRecipeForm.get('ingredients') as FormArray;
  }

  private createIngredientFormGroup(): FormGroup {
    return this.fb.group({
      name: ['', Validators.required],
      quantity: [0, Validators.required],
      unit: ['', Validators.required]
    });
  }

  protected addIngredient(): void {
    this.ingredients.push(this.createIngredientFormGroup());
  }

 protected removeIngredient(index: number): void {
    this.ingredients.removeAt(index);
  }

  protected onSubmit(): void {
    if (this.addRecipeForm.valid) {
      const newId = this.recipeService.generateNextId();
      const newRecipe = { id: newId, ...this.addRecipeForm.value };

      console.log('New Recipe:', newRecipe);
      this.recipeService.addRecipe(newRecipe);
      this.addRecipeForm.reset({ isFavorite: false, ingredients: [this.createIngredientFormGroup().value] });
      this.router.navigate(['/recipes']);
    } else {
      console.log('Form is invalid');
      this.addRecipeForm.markAllAsTouched();
    }

}}