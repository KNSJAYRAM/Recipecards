import React from 'react';
import './RecipeCard.css';

const RecipeCard = ({ 
  name, 
  cookingTime, 
  difficulty, 
  description, 
  image, 
  ingredients, 
  dietaryTags 
}) => {
  // Function to get difficulty color
  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy':
        return '#4CAF50'; // Green
      case 'medium':
        return '#FF9800'; // Orange
      case 'hard':
        return '#F44336'; // Red
      default:
        return '#757575'; // Gray
    }
  };

  // Function to get dietary tag colors
  const getDietaryTagColor = (tag) => {
    switch (tag.toLowerCase()) {
      case 'vegetarian':
        return '#8BC34A';
      case 'vegan':
        return '#4CAF50';
      case 'gluten-free':
        return '#FF9800';
      default:
        return '#2196F3';
    }
  };

  return (
    <div className="recipe-card">
      {/* Recipe Image with Fallback */}
      <div className="recipe-image-container">
        {image ? (
          <img src={image} alt={name} className="recipe-image" />
        ) : (
          <div className="recipe-image-fallback">
            <span className="fallback-icon">🍳</span>
            <p>No Image Available</p>
          </div>
        )}
      </div>

      {/* Recipe Content */}
      <div className="recipe-content">
        {/* Recipe Name */}
        <h2 className="recipe-name">{name}</h2>

        {/* Recipe Meta Info */}
        <div className="recipe-meta">
          <div className="cooking-time">
            <span className="time-icon">⏱️</span>
            <span>{cookingTime}</span>
          </div>
          
          <div 
            className="difficulty"
            style={{ backgroundColor: getDifficultyColor(difficulty) }}
          >
            {difficulty}
          </div>
        </div>

        {/* Recipe Description */}
        <p className="recipe-description">{description}</p>

        {/* Ingredients - Conditional Rendering */}
        {ingredients && ingredients.length > 0 && (
          <div className="ingredients-section">
            <h3 className="section-title">Ingredients:</h3>
            <ul className="ingredients-list">
              {ingredients.map((ingredient, index) => (
                <li key={index} className="ingredient-item">
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Dietary Tags - Conditional Rendering */}
        {dietaryTags && dietaryTags.length > 0 && (
          <div className="dietary-tags-section">
            <h3 className="section-title">Dietary Tags:</h3>
            <div className="dietary-tags">
              {dietaryTags.map((tag, index) => (
                <span 
                  key={index} 
                  className="dietary-tag"
                  style={{ backgroundColor: getDietaryTagColor(tag) }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeCard;
