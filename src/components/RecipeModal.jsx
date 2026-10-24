import { formatCookingTime } from "../utils/recipeTime";
export default function RecipeModal({
  recipe,
  favourite,
  onClose,
  onFavourite,
  onCart,
  onPlanner,
}) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="recipe-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <img
          className="modal-image"
          src={recipe.image}
          alt={recipe.name}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />

        <div className="modal-content">
          <div className="tag-row">
            {recipe.categories?.map((cat) => (
              <span key={cat}>{cat}</span>
            ))}
          </div>

          <h1>{recipe.name}</h1>

          <div className="modal-meta">
            <span>🌍 {recipe.cuisine || "International"}</span>
            <span>⏱️ {formatCookingTime(recipe)}</span>
            <span>👥 {recipe.servings || 2} servings</span>
          </div>

          <div className="modal-actions">
            <button className="primary-btn" onClick={onPlanner}>
              📅 Add to Planner
            </button>

            <button className="secondary-btn" onClick={onCart}>
              🛒 Add Ingredients to Cart
            </button>

            <button className="icon-action" onClick={onFavourite}>
              {favourite ? "❤️ Saved" : "🤍 Favourite"}
            </button>
          </div>

          <div className="recipe-details">
            <div>
              <h2>Ingredients</h2>

              {recipe.ingredients?.length ? (
                <ul className="ingredients-detail">
                  {recipe.ingredients.map((ingredient, index) => {
                    const name =
                      typeof ingredient === "string"
                        ? ingredient
                        : ingredient.name;

                    const quantity =
                      typeof ingredient === "string"
                        ? ""
                        : ingredient.quantity;

                    return (
                      <li key={index}>
                        <span>• {name}</span>
                        <strong>{quantity}</strong>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p>No ingredient details available for this API recipe.</p>
              )}
            </div>

            <div>
              <h2>How to make it</h2>

              <ol className="instructions">
                {recipe.instructions?.map((step, index) => (
                  <li key={index}>
                    <span>{index + 1}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
