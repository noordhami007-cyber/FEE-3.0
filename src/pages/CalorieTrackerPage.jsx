export default function CalorieTrackerPage({
  calorieForm,
  setCalorieForm,
  addCalorieEntry,
  calorieLog,
  setCalorieLog,
}) {
  const today = new Date().toLocaleDateString();
  const todaysMeals = calorieLog.filter((item) => item.date === today);
  const totalCalories = todaysMeals.reduce(
    (sum, item) => sum + Number(item.calories || 0),
    0,
  );

  return (
    <section className="page-section">
      <div className="page-title">
        <span className="section-kicker">DAILY CALORIE TRACKER</span>
        <h1>Calories 🔥</h1>
        <p>Log your meals and keep an eye on your daily calorie total.</p>
      </div>

      <div className="calorie-layout">
        <form className="glass-card calorie-form" onSubmit={addCalorieEntry}>
          <h2>Add a meal</h2>
          <div className="input-group">
            <label htmlFor="calorie-name">Meal or food</label>
            <input
              id="calorie-name"
              required
              value={calorieForm.name}
              onChange={(event) => setCalorieForm({ ...calorieForm, name: event.target.value })}
              placeholder="e.g. Breakfast"
            />
          </div>
          <div className="input-group">
            <label htmlFor="calorie-value">Calories (kcal)</label>
            <input
              id="calorie-value"
              type="number"
              min="1"
              required
              value={calorieForm.calories}
              onChange={(event) => setCalorieForm({ ...calorieForm, calories: event.target.value })}
              placeholder="e.g. 350"
            />
          </div>
          <button className="primary-btn" type="submit">+ Add meal</button>
        </form>

        <div className="glass-card calorie-summary">
          <span className="section-kicker">TODAY&apos;S TOTAL</span>
          <strong>{totalCalories}</strong>
          <span>kcal logged</span>
        </div>
      </div>

      <div className="cart-list calorie-list">
        {todaysMeals.map((item) => (
          <div className="cart-item diary-entry" key={item.id}>
            <strong>{item.name}</strong>
            <div>
              <span>{item.calories} kcal</span>
              <button
                aria-label={`Remove ${item.name}`}
                onClick={() => setCalorieLog((items) => items.filter((entry) => entry.id !== item.id))}
              >×</button>
            </div>
          </div>
        ))}
        {todaysMeals.length === 0 && <p className="empty-state">No meals logged today yet.</p>}
      </div>
    </section>
  );
}
