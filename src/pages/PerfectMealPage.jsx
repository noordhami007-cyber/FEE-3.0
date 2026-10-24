import { formatCookingTime } from "../utils/recipeTime";
export default function PerfectMealPage({perfectMeal, setPerfectMeal, findPerfectMeal, findAnotherMeal, hasAnotherRecipe, perfectResult, openRecipe, openPlanner}) {
  return (
        <section className="page-section perfect-page">
          <div className="perfect-heading">
            <div>
              <span className="section-kicker">YOUR PERSONAL MEAL FINDER</span>
              <h1>Make tonight delicious<span> ✨</span></h1>
            </div>
            <p>Set your limits. We’ll find a recipe that fits.</p>
          </div>

          <div className="perfect-layout">
            <div className="perfect-form glass-card">
              <div className="perfect-form-heading">
                <span className="perfect-step">01</span>
                <div><h2>Your preferences</h2><p>Adjust the meal to your day.</p></div>
              </div>
              <div className="form-grid">
                <div className="input-group">
                  <label>👥 Servings</label>
                  <input
                    type="number"
                    min="1"
                    value={perfectMeal.servings}
                    onChange={(e) =>
                      setPerfectMeal({
                        ...perfectMeal,
                        servings: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="input-group">
                  <label>🍽️ Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={perfectMeal.quantity}
                    onChange={(e) =>
                      setPerfectMeal({
                        ...perfectMeal,
                        quantity: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="input-group">
                  <label>⏱️ Max Duration (min)</label>
                  <input
                    type="number"
                    min="5"
                    value={perfectMeal.duration}
                    onChange={(e) =>
                      setPerfectMeal({
                        ...perfectMeal,
                        duration: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="input-group">
                  <label>💰 Budget (₹)</label>
                  <input
                    type="number"
                    min="50"
                    value={perfectMeal.budget}
                    onChange={(e) =>
                      setPerfectMeal({
                        ...perfectMeal,
                        budget: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <p className="perfect-budget-note">Budget estimate: ₹50 per ingredient, scaled to servings.</p>
              <button className="primary-btn full-btn" onClick={findPerfectMeal}>Find my perfect meal <span>→</span></button>
            </div>

            {perfectResult ? (
              <div className="perfect-result">
                <span className="match-badge">BEST FIT FOR YOUR SETTINGS ✨</span>

                <img
                  src={perfectResult.image}
                  alt={perfectResult.name}
                />

                <div className="perfect-result-content">
                  <div className="perfect-result-heading">
                    <h2>{perfectResult.name}</h2>
                  </div>

                  <div className="meta-row">
                    <span>⏱️ {formatCookingTime(perfectResult)}</span>
                    <span>👥 Target: {perfectMeal.servings} · {perfectResult.servings ? `Recipe serves ${perfectResult.servings}` : "Recipe serving count not listed"}</span>
                    <span>💰 Est. ₹{Math.round(Math.max(1, perfectResult.ingredients?.length || 5) * 50 * Number(perfectMeal.quantity) * (Number(perfectMeal.servings) / (perfectResult.servings || 2)))}</span>
                  </div>
                  <div className="button-row perfect-result-actions">
                    <button className="primary-btn" onClick={() => openRecipe(perfectResult)}>View Recipe</button>
                    <button className="secondary-btn" onClick={() => openPlanner(perfectResult)}>📅 Add to Planner</button>
                    <button
                      className="secondary-btn"
                      onClick={findAnotherMeal}
                      disabled={!hasAnotherRecipe}
                      title={!hasAnotherRecipe ? "Search for more recipes to get another result" : "Find a different recipe with your current preferences"}
                    >
                      🤔 Think again
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="perfect-empty">
                <div className="perfect-empty-icon">🥗</div>
                <span className="section-kicker">MADE FOR YOUR MOOD</span>
                <h2>Your next favourite<br />meal is one click away.</h2>
                <p>Choose your servings, time and budget, then let Feastly do the pairing.</p>
                <div className="perfect-empty-tags"><span>Fresh ideas</span><span>Easy to make</span><span>Made for you</span></div>
              </div>
            )}
          </div>
        </section>
  );
}
