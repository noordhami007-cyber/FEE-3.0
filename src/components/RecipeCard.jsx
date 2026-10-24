import { formatCookingTime } from "../utils/recipeTime";
import { useState } from "react";

export default function RecipeCard({ recipe, favourite, onFavourite, onOpen }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="recipe-card">
      <div className="recipe-image-wrap">
        {imageFailed ? (
          <div className="image-fallback" aria-label={`${recipe.name} image unavailable`}>🍽️</div>
        ) : (
          <img
            src={recipe.image}
            alt={recipe.name}
            onError={() => setImageFailed(true)}
          />
        )}

        <button className="heart-btn" onClick={onFavourite}>
          {favourite ? "❤️" : "🤍"}
        </button>

        <span className="recipe-time">
          ⏱️ {formatCookingTime(recipe)}
        </span>
      </div>

      <div className="recipe-card-content">
        <div className="tag-row">
          {recipe.categories?.slice(0, 2).map((cat) => (
            <span key={cat}>{cat}</span>
          ))}
        </div>

        <h3>{recipe.name}</h3>

        <p>
          {recipe.cuisine || "Delicious"} · {recipe.servings || 2} servings
        </p>

        <button className="view-recipe-btn" onClick={onOpen}>
          View Recipe →
        </button>
      </div>
    </article>
  );
}
