import { RecipeModel } from "./models";

export const MOCK_RECIPES: RecipeModel[] = [
    {
        id: 1,
        name: 'Spaghetti Carbonara',
        description: 'A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.',
        imgUrl: 'spaghetti-carbonara.jpg',
        isFavorite: true,
        ingredients: [
            { name: 'Spaghetti', quantity: 200, unit: 'grams' },
            { name: 'Pancetta', quantity: 100, unit: 'grams' },
            { name: 'Eggs', quantity: 2, unit: 'pieces' },  
            { name: 'Parmesan Cheese', quantity: 50, unit: 'grams' },
            { name: 'Black Pepper', quantity: 1, unit: 'teaspoon' }
        ]
    },
    {
        id: 2,
        name: 'Chicken Curry',      
        description: 'A flavorful and spicy chicken curry made with a blend of spices, tomatoes, and coconut milk.',
        imgUrl: '46822-Indian-Chicken-Curry-PICS-Beauty-4x3-9535b806e7dc4f1da14f8ddb7a6367a4.jpg',
        isFavorite: false,
        ingredients: [
            { name: 'Chicken', quantity: 500, unit: 'grams' },
            { name: 'Curry Powder', quantity: 2, unit: 'tablespoons' },
            { name: 'Coconut Milk', quantity: 400, unit: 'ml' },
            { name: 'Onion', quantity: 1, unit: 'piece' }
        ]
    },
    {
        id: 3,
        name: 'Vegetable Stir Fry',      
        description: 'A quick and healthy vegetable stir fry made with a variety of fresh vegetables and a savory sauce.',
        imgUrl: 'vegetable-stir-fry.jpg',
        isFavorite: true,
        ingredients: [
            { name: 'Broccoli', quantity: 150, unit: 'grams' },
            { name: 'Bell Pepper', quantity: 1, unit: 'piece' },
            { name: 'Carrot', quantity: 1, unit: 'piece' },
            { name: 'Soy Sauce', quantity: 2, unit: 'tablespoons' }
        ]
    }
]; 