import { RecipeModel } from "./models";

export const MOCK_RECIPES: RecipeModel[] = [
    {
        id: 1,
        name: 'Spaghetti Carbonara',
        description: 'A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.',
        imgUrl: './oefenen_ts/spaghetti-carbonara.jpg',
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
        imgUrl: './oefenen_ts/chicken-curry.jpg',
        ingredients: [
            { name: 'Chicken', quantity: 500, unit: 'grams' },
            { name: 'Curry Powder', quantity: 2, unit: 'tablespoons' },
            { name: 'Coconut Milk', quantity: 400, unit: 'ml' },
            { name: 'Onion', quantity: 1, unit: 'piece' }
        ]
    }
];