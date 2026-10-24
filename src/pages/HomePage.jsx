import RecipeCard from "../components/RecipeCard";

export default function HomePage({setPage, search, setSearch, categories, activeCategory, setActiveCategory, apiLoading, apiError, filteredRecipes, isFavourite, toggleFavourite, openRecipe}) {
  return (
        <>
          <section className="hero">
            <div className="hero-content">
              <div className="eyebrow">WELCOME TO YOUR DIGITAL KITCHEN</div>

              <h1>
                Cook something
                <span> unforgettable.</span>
              </h1>

              <p>
                Discover delicious recipes, spin for a surprise, build your
                perfect meal and plan your entire week.
              </p>

              <div className="hero-actions">
                <button
                  className="primary-btn"
                  onClick={() => setPage("perfect")}
                >
                  ✨ Build My Perfect Meal
                </button>

                <button
                  className="secondary-btn"
                  onClick={() => setPage("spin")}
                >
                  🎡 Spin the Plate
                </button>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-orbit orbit-one"></div>
              <div className="hero-orbit orbit-two"></div>

              <div className="floating-card card-top">
                🔥 <strong>Trending</strong>
                <small>Butter Chicken</small>
              </div>

              <div className="hero-food">🍛</div>

              <div className="floating-card card-bottom">
                ⭐ <strong>4.9</strong>
                <small>Loved by foodies</small>
              </div>
            </div>
          </section>

          <section className="quick-tools">
            <div
              className="tool-card tool-orange"
              onClick={() => setPage("spin")}
            >
              <span>🎡</span>
              <div>
                <h3>Spin the Plate</h3>
                <p>Let fate choose your next meal.</p>
              </div>
              <b>→</b>
            </div>

            <div
              className="tool-card tool-purple"
              onClick={() => setPage("perfect")}
            >
              <span>✨</span>
              <div>
                <h3>Perfect Meal</h3>
                <p>Match food to your time & budget.</p>
              </div>
              <b>→</b>
            </div>

            <div
              className="tool-card tool-green"
              onClick={() => setPage("planner")}
            >
              <span>📅</span>
              <div>
                <h3>Meal Planner</h3>
                <p>Own your entire week.</p>
              </div>
              <b>→</b>
            </div>
          </section>

          <section className="content-section">
            <div className="section-heading">
              <div>
                <span className="section-kicker">EXPLORE</span>
                <h2>What's cooking?</h2>
              </div>

              <div className="search-box">
                🔍
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search recipes..."
                />
              </div>
            </div>

            <div className="category-row">
              {categories.map((category) => (
                <button
                  key={category}
                  className={
                    activeCategory === category ? "category-active" : ""
                  }
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {apiLoading && (
              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900 animate-pulse" role="status">
                Loading fresh recipes…
              </div>
            )}
            {apiError && !apiLoading && (
              <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800" role="status">
                {apiError}
              </div>
            )}

            {!apiLoading && !apiError && filteredRecipes.length === 0 && (
              <div className="mt-5 rounded-xl border border-slate-200 bg-white px-4 py-6 text-center text-sm text-slate-600" role="status">
                No recipes found. Try another name or category.
              </div>
            )}

            <div className="recipe-grid">
              {filteredRecipes.slice(0, 18).map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  favourite={isFavourite(recipe)}
                  onFavourite={() => toggleFavourite(recipe)}
                  onOpen={() => openRecipe(recipe)}
                />
              ))}
            </div>
          </section>
        </>
  );
}
