import { useState } from "react";

const APP_ID = import.meta.env.VITE_EDAMAM_APP_ID;
const APP_KEY = import.meta.env.VITE_EDAMAM_APP_KEY;

function getNutrient(result, code) {
  return Math.round(result?.totalNutrients?.[code]?.quantity || 0);
}

export default function CalorieTrackerPage({
  calorieForm,
  setCalorieForm,
  addCalorieEntry,
  calorieLog,
  setCalorieLog,
}) {
  const [recipeTitle, setRecipeTitle] = useState("");
  const [servings, setServings] = useState("1");
  const [foodDescription, setFoodDescription] = useState("");
  const [nutritionResult, setNutritionResult] = useState(null);
  const [nutritionLoading, setNutritionLoading] = useState(false);
  const [nutritionError, setNutritionError] = useState("");
  const today = new Date().toLocaleDateString();
  const todaysMeals = calorieLog.filter((item) => item.date === today);
  const totalCalories = todaysMeals.reduce((sum, item) => sum + Number(item.calories || 0), 0);

  async function analyzeNutrition(event) {
    event.preventDefault();
    setNutritionError("");
    setNutritionResult(null);

    if (!APP_ID || !APP_KEY) {
      setNutritionError("Add your Edamam App ID and App Key to .env.local to enable nutrition estimates.");
      return;
    }

    const ingredients = foodDescription
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    if (!ingredients.length) {
      setNutritionError("Enter at least one ingredient with an amount, such as 1 cup cooked rice.");
      return;
    }

    setNutritionLoading(true);
    try {
      const query = new URLSearchParams({ app_id: APP_ID, app_key: APP_KEY });
      const response = await fetch(`https://api.edamam.com/api/nutrition-details?${query}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: recipeTitle.trim(), yield: servings, ingr: ingredients }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Edamam could not analyze those ingredients. Check the amounts and try again.");
      }
      setNutritionResult(data);
    } catch (error) {
      setNutritionError(error.message || "Nutrition service is unavailable. Try again later.");
    } finally {
      setNutritionLoading(false);
    }
  }

  function addNutritionToDiary() {
    if (!nutritionResult) return;
    const recipeServings = Number(nutritionResult.yield) || Number(servings) || 1;
    setCalorieLog((items) => [...items, {
      id: Date.now(),
      name: recipeTitle.trim(),
      calories: Math.round((nutritionResult.calories || 0) / recipeServings),
      protein: Math.round(getNutrient(nutritionResult, "PROCNT") / recipeServings),
      carbs: Math.round(getNutrient(nutritionResult, "CHOCDF") / recipeServings),
      fat: Math.round(getNutrient(nutritionResult, "FAT") / recipeServings),
      date: today,
    }]);
    setRecipeTitle("");
    setFoodDescription("");
    setNutritionResult(null);
  }

  return (
    <section className="page-section">
      <div className="page-title">
        <span className="section-kicker">DAILY FOOD JOURNAL</span>
        <h1>Nutrition Diary 🔥</h1>
        <p>Estimate a meal&apos;s nutrition with Edamam, then keep track of what you eat.</p>
      </div>

      <section className="glass-card nutrition-tool">
        <div className="nutrition-tool-heading">
          <div>
            <span className="section-kicker">EDAMAM NUTRITION ANALYSIS</span>
            <h2>Estimate a meal</h2>
            <p>Enter ingredients with amounts, one per line.</p>
          </div>
          <span className="nutrition-tool-icon" aria-hidden="true">🥗</span>
        </div>

        <form onSubmit={analyzeNutrition}>
          <div className="input-group nutrition-title-input">
            <label htmlFor="nutrition-title">Meal or recipe name</label>
            <input
              id="nutrition-title"
              value={recipeTitle}
              onChange={(event) => {
                setRecipeTitle(event.target.value);
                setNutritionResult(null);
              }}
              placeholder="e.g. Lentil rice bowl"
              required
            />
          </div>
          <div className="input-group nutrition-serving-input">
            <label htmlFor="nutrition-servings">Servings in this recipe</label>
            <input
              id="nutrition-servings"
              type="number"
              min="1"
              step="1"
              value={servings}
              onChange={(event) => {
                setServings(event.target.value);
                setNutritionResult(null);
              }}
              required
            />
          </div>
          <div className="nutrition-ingredients-input">
            <label htmlFor="nutrition-description">Ingredients and amounts</label>
            <textarea
              id="nutrition-description"
              value={foodDescription}
              onChange={(event) => {
                setFoodDescription(event.target.value);
                setNutritionResult(null);
              }}
              placeholder={"1 cup cooked rice\n1 cup cooked lentils\n1 teaspoon olive oil"}
              rows="4"
              required
            />
          </div>
          <button className="primary-btn" type="submit" disabled={nutritionLoading}>
            {nutritionLoading ? "Estimating…" : "Estimate nutrition"}
          </button>
        </form>

        {nutritionError && <p className="nutrition-error" role="alert">{nutritionError}</p>}

        {nutritionResult && (
          <div className="nutrition-result" aria-live="polite">
            <div className="nutrition-calories">
              <strong>{Math.round((nutritionResult.calories || 0) / (Number(nutritionResult.yield) || Number(servings) || 1))}</strong>
              <span>estimated kcal per serving</span>
            </div>
            <div className="nutrition-macros">
              <div><strong>{Math.round(getNutrient(nutritionResult, "PROCNT") / (Number(nutritionResult.yield) || Number(servings) || 1))} g</strong><span>Protein</span></div>
              <div><strong>{Math.round(getNutrient(nutritionResult, "CHOCDF") / (Number(nutritionResult.yield) || Number(servings) || 1))} g</strong><span>Carbs</span></div>
              <div><strong>{Math.round(getNutrient(nutritionResult, "FAT") / (Number(nutritionResult.yield) || Number(servings) || 1))} g</strong><span>Fat</span></div>
            </div>
            {(nutritionResult.healthLabels?.length > 0 || nutritionResult.dietLabels?.length > 0) && (
              <div className="nutrition-labels">
                {[...(nutritionResult.dietLabels || []), ...(nutritionResult.healthLabels || [])]
                  .slice(0, 6)
                  .map((label) => <span key={label}>{label}</span>)}
              </div>
            )}
            <button className="secondary-btn" onClick={addNutritionToDiary}>
              + Log one serving
            </button>
          </div>
        )}
        <a className="nutrition-credit" href="https://www.edamam.com/" target="_blank" rel="noreferrer">
          Nutrition estimates powered by Edamam
        </a>
      </section>

      <div className="calorie-layout nutrition-diary-layout">
        <form className="glass-card calorie-form" onSubmit={addCalorieEntry}>
          <h2>Quick manual entry</h2>
          <div className="input-group">
            <label htmlFor="calorie-name">Meal or food</label>
            <input id="calorie-name" required value={calorieForm.name} onChange={(event) => setCalorieForm({ ...calorieForm, name: event.target.value })} placeholder="e.g. Breakfast" />
          </div>
          <div className="input-group">
            <label htmlFor="calorie-value">Calories (kcal)</label>
            <input id="calorie-value" type="number" min="1" required value={calorieForm.calories} onChange={(event) => setCalorieForm({ ...calorieForm, calories: event.target.value })} placeholder="e.g. 350" />
          </div>
          <button className="primary-btn" type="submit">+ Add meal</button>
        </form>
        <div className="glass-card calorie-summary">
          <span className="section-kicker">TODAY</span>
          <strong>{totalCalories}</strong>
          <span>kcal logged</span>
        </div>
      </div>

      <div className="cart-list calorie-list">
        {todaysMeals.map((item) => (
          <div className="cart-item diary-entry" key={item.id}>
            <div className="diary-entry-info">
              <strong>{item.name}</strong>
              {item.protein !== undefined && (
                <small>Protein {item.protein} g · Carbs {item.carbs} g · Fat {item.fat} g</small>
              )}
            </div>
            <div>
              <span>{item.calories} kcal</span>
              <button aria-label={`Remove ${item.name}`} onClick={() => setCalorieLog((items) => items.filter((entry) => entry.id !== item.id))}>×</button>
            </div>
          </div>
        ))}
        {todaysMeals.length === 0 && <p className="empty-state">No meals logged today yet.</p>}
      </div>
    </section>
  );
}
