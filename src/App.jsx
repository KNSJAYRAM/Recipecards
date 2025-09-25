import React from 'react';
import RecipeCard from './RecipeCard';
import './App.css';

// Sample recipe data
const recipes = [
  {
    name: "Classic Margherita Pizza",
    cookingTime: "30 minutes",
    difficulty: "Medium",
    description: "A traditional Italian pizza with fresh tomatoes, mozzarella, and basil. Perfect for a cozy dinner at home.",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
    ingredients: [
      "Pizza dough",
      "Tomato sauce",
      "Fresh mozzarella",
      "Fresh basil leaves",
      "Olive oil",
      "Salt and pepper"
    ],
    dietaryTags: ["Vegetarian"]
  },
  {
    name: "Spicy Thai Curry",
    cookingTime: "45 minutes",
    difficulty: "Hard",
    description: "Aromatic and spicy Thai curry with coconut milk, vegetables, and your choice of protein. Rich in flavor and perfect for warming up.",
    image: "data:image/jpeg;base64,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",
    ingredients: [
      "Coconut milk",
      "Red curry paste",
      "Bell peppers",
      "Bamboo shoots",
      "Thai basil",
      "Fish sauce",
      "Brown sugar"
    ],
    dietaryTags: ["Gluten-Free"]
  },
  {
    name: "Avocado Toast Deluxe",
    cookingTime: "10 minutes",
    difficulty: "Easy",
    description: "Elevate your breakfast with this delicious avocado toast topped with cherry tomatoes, seeds, and a drizzle of balsamic glaze.",
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop",
    ingredients: [
      "Sourdough bread",
      "Ripe avocado",
      "Cherry tomatoes",
      "Pumpkin seeds",
      "Balsamic glaze",
      "Salt and pepper",
      "Lemon juice"
    ],
    dietaryTags: ["Vegetarian", "Vegan"]
  },
  {
    name: "Beef Wellington",
    cookingTime: "2 hours 30 minutes",
    difficulty: "Hard",
    description: "An elegant and impressive dish featuring tender beef wrapped in puff pastry with mushroom duxelles and prosciutto.",
    image: "https://www.bing.com/th/id/OIP.qXOLVaAoFKkohVmRpmzXLAHaLG?w=152&h=209&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2",
    ingredients: [
      "Beef tenderloin",
      "Puff pastry",
      "Mushrooms",
      "Prosciutto",
      "Dijon mustard",
      "Egg wash",
      "Fresh thyme"
    ],
    dietaryTags: []
  },
  {
    name: "Mediterranean Quinoa Bowl",
    cookingTime: "25 minutes",
    difficulty: "Easy",
    description: "A healthy and refreshing bowl packed with quinoa, fresh vegetables, olives, and feta cheese. Perfect for lunch or dinner.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    ingredients: [
      "Quinoa",
      "Cherry tomatoes",
      "Cucumber",
      "Red onion",
      "Kalamata olives",
      "Feta cheese",
      "Olive oil",
      "Lemon juice"
    ],
    dietaryTags: ["Vegetarian", "Gluten-Free"]
  }
];

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">🍳 Delicious Recipes</h1>
        <p className="app-subtitle">Discover amazing recipes for every occasion</p>
      </header>
      
      <main className="recipes-container">
        {recipes.map((recipe, index) => (
          <RecipeCard
            key={index}
            name={recipe.name}
            cookingTime={recipe.cookingTime}
            difficulty={recipe.difficulty}
            description={recipe.description}
            image={recipe.image}
            ingredients={recipe.ingredients}
            dietaryTags={recipe.dietaryTags}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
