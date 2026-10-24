export default function SpinPage({
  recipe,
  recipes = [],
  spinning,
  loading,
  onSpin,
  onOpen,
  onPlanner,
  onBack,
}) {
  return (
    <main className="spin-page">
      <button className="back-btn spin-back" onClick={onBack}>
        ← Back to recipes
      </button>

      <div className="spin-layout">
        <section className="spin-copy">
          <span className="section-kicker">THE DINNER DECIDER</span>
          <h1>Let the plate choose.</h1>
          <p>
            Too many delicious options? Give the plate a spin and find your next meal.
          </p>

          <div className="spin-count">
            <span className="spin-count-icon">🍴</span>
            <span><strong>{recipes.length}</strong> dishes on today&apos;s plate</span>
          </div>

          <button
            className="spin-btn"
            onClick={onSpin}
            disabled={spinning || loading || recipes.length === 0}
          >
            {spinning ? "SPINNING…" : loading ? "LOADING DISHES…" : "🎡 SPIN THE PLATE"}
          </button>

          {recipe && !spinning ? (
            <article className="spin-result-card" aria-live="polite">
              <img src={recipe.image} alt={recipe.name} />
              <div className="spin-result-info">
                <span className="match-badge">YOUR SURPRISE MEAL</span>
                <h2>{recipe.name}</h2>
                <p>{recipe.cuisine || "A tasty surprise"} · {recipe.cookingTime || "Time not listed"}</p>
                <div className="spin-result-actions">
                  <button className="primary-btn" onClick={() => onOpen(recipe)}>
                    View Recipe
                  </button>
                  <button className="secondary-btn" onClick={() => onPlanner(recipe)}>
                    📅 Add to Planner
                  </button>
                </div>
              </div>
            </article>
          ) : (
            <div className="spin-prompt" aria-live="polite">
              <span>{loading ? "⏳" : "✨"}</span>
              <div>
                <strong>{loading ? "Setting the table…" : "Ready for a surprise?"}</strong>
                <small>{loading ? "Loading your recipes" : "Your chosen dish will appear here."}</small>
              </div>
            </div>
          )}
        </section>

        <div className="spin-visual" aria-label={`${recipes.length} recipe photos arranged around a plate`}>
          <div className={`spin-plate ${spinning ? "spin-plate-moving" : ""}`}>
            <div className="spin-plate-edge" />
            <div className="spin-photo-ring">
              {recipes.map((dish, index) => {
                const angle = (360 / recipes.length) * index;
                return (
                  <div
                    className="spin-dish-photo"
                    key={dish.id}
                    style={{
                      "--photo-angle": `${angle}deg`,
                      "--photo-counter-angle": `${-angle}deg`,
                    }}
                    title={dish.name}
                  >
                    <img src={dish.image} alt={dish.name} />
                  </div>
                );
              })}
            </div>
            <div className="spin-plate-center">
              <span>🍽️</span>
              <small>FEASTLY</small>
            </div>
          </div>
          <div className="spin-visual-caption">
            <span className="spin-caption-dot" />
            {recipes.length ? "Every dish has a chance" : "Your plate is getting ready"}
          </div>
        </div>
      </div>
    </main>
  );
}
