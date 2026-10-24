export default function IngredientsPage({newIngredient, setNewIngredient, addIngredient, ingredients, addToCart, removeIngredient, setPage}) {
  return (
        <section className="page-section">
          <div className="page-title">
            <span className="section-kicker">YOUR KITCHEN</span>
            <h1>My Ingredients 🥕</h1>
            <p>Keep track of what's already available at home.</p>
          </div>

          <div className="ingredient-layout">
            <div className="glass-card">
              <h2>Add Ingredient</h2>

              <div className="add-row">
                <input
                  value={newIngredient}
                  onChange={(e) => setNewIngredient(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") addIngredient();
                  }}
                  placeholder="e.g. Tomatoes"
                />

                <button className="primary-btn" onClick={addIngredient}>
                  + Add
                </button>
              </div>

              <div className="ingredient-list">
                {ingredients.length === 0 ? (
                  <div className="empty-state">
                    🥕
                    <h3>Your kitchen is empty</h3>
                    <p>Add ingredients you already have.</p>
                  </div>
                ) : (
                  ingredients.map((item) => (
                    <div className="ingredient-chip" key={item}>
                      <span>✓ {item}</span>

                      <div>
                        <button onClick={() => addToCart(item, "1")}>
                          🛒
                        </button>

                        <button onClick={() => removeIngredient(item)}>
                          ×
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="glass-card ingredient-tip">
              <div className="ingredient-tip-heading">
                <span className="big-emoji" aria-hidden="true">💡</span>
                <div>
                  <span className="section-kicker">SMART SHOPPING</span>
                  <h2>Kitchen Hack</h2>
                </div>
              </div>
              <p>
                Add your existing ingredients here and use the shopping cart
                only for what you actually need.
              </p>

              <button
                className="secondary-btn"
                onClick={() => setPage("cart")}
              >
                Open Shopping Cart <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </section>
  );
}
