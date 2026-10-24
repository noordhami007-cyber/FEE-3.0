import RecipeCard from "../components/RecipeCard";

export default function FavouritesPage({favourites, setPage, toggleFavourite, openRecipe}) {
  return (
        <section className="page-section">
          <div className="page-title">
            <span className="section-kicker">SAVED FOR LATER</span>
            <h1>Your Favourites ❤️</h1>
            <p>Your personally curated collection of recipes.</p>
          </div>

          {favourites.length === 0 ? (
            <div className="empty-state large-empty">
              ❤️
              <h2>No favourites yet</h2>
              <p>Tap the heart on any recipe to save it here.</p>

              <button
                className="primary-btn"
                onClick={() => setPage("home")}
              >
                Explore Recipes
              </button>
            </div>
          ) : (
            <div className="recipe-grid">
              {favourites.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  favourite
                  onFavourite={() => toggleFavourite(recipe)}
                  onOpen={() => openRecipe(recipe)}
                />
              ))}
            </div>
          )}
        </section>
  );
}
