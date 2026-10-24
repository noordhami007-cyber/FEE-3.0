const MEAL_ICONS = {
  Breakfast: "☀️",
  Lunch: "🥗",
  Dinner: "🌙",
  Snacks: "🍿",
};

export default function MealPlannerPage({ DAYS, MEAL_TYPES, planner, removeFromPlanner }) {
  const plannedMeals = DAYS.reduce(
    (total, day) => total + MEAL_TYPES.filter((type) => planner[day]?.[type]).length,
    0
  );
  const totalSlots = DAYS.length * MEAL_TYPES.length;
  const openSlots = totalSlots - plannedMeals;
  const plannedDays = DAYS.filter((day) => MEAL_TYPES.some((type) => planner[day]?.[type])).length;
  const today = new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(new Date());

  return (
    <section className="page-section planner-page">
      <header className="planner-hero">
        <div className="planner-hero-copy">
          <span className="planner-hero-kicker">YOUR WEEK · PLAN AHEAD</span>
          <h1>Meal Planner <span aria-hidden="true">↗</span></h1>
          <p>Make your week easier, one delicious meal at a time.</p>
        </div>
        <div className="planner-hero-highlight">
          <span aria-hidden="true">✦</span>
          <div><strong>{plannedDays}<small>/7</small></strong><span>days planned</span></div>
          <div className="planner-highlight-ring" aria-hidden="true">🥑</div>
        </div>
        <div className="planner-hero-orb planner-orb-one" aria-hidden="true" />
        <div className="planner-hero-orb planner-orb-two" aria-hidden="true" />
      </header>

      <div className="planner-stats" aria-label="Weekly meal plan summary">
        <div className="planner-stat">
          <span className="planner-stat-icon stat-green" aria-hidden="true">🍽️</span>
          <div><strong>{plannedMeals}</strong><span>meals planned</span></div>
        </div>
        <div className="planner-stat">
          <span className="planner-stat-icon stat-peach" aria-hidden="true">＋</span>
          <div><strong>{openSlots}</strong><span>open meal slots</span></div>
        </div>
        <div className="planner-stat planner-stat-note">
          <span>Fill your week from any recipe&apos;s <b>Add to Planner</b> button.</span>
        </div>
      </div>

      <div className="planner-board-heading">
        <div><span className="section-kicker">YOUR MEAL BOARD</span><h2>One week at a glance</h2></div>
        <span className="planner-slot-count">{totalSlots} weekly slots</span>
      </div>

      <div className="planner-grid">
        {DAYS.map((day, dayIndex) => {
          const dayMeals = MEAL_TYPES.filter((type) => planner[day]?.[type]).length;
          const isToday = day === today;

          return (
            <article className={`day-card ${isToday ? "day-card-today" : ""}`} key={day}>
              <header className="day-card-heading">
                <span className="day-number">{String(dayIndex + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{day}</h3>
                  <span>{dayMeals ? `${dayMeals} ${dayMeals === 1 ? "meal" : "meals"} planned` : "Ready for a plan"}</span>
                </div>
                {isToday && <span className="today-pill">TODAY</span>}
              </header>

              <div className="day-meals">
                {MEAL_TYPES.map((type) => {
                  const meal = planner[day]?.[type];
                  return (
                    <div className={`planner-slot ${meal ? "planner-slot-filled" : ""}`} key={type}>
                      <span className={`slot-icon slot-${type.toLowerCase()}`} aria-hidden="true">
                        {MEAL_ICONS[type] || "🍴"}
                      </span>
                      <div className="planner-slot-copy">
                        <span className="slot-label">{type}</span>
                        {meal ? (
                          <span className="planner-meal-name" title={meal.name}>{meal.name}</span>
                        ) : (
                          <span className="empty-slot">Not planned</span>
                        )}
                      </div>
                      {meal && (
                        <button
                          className="planner-remove-btn"
                          aria-label={`Remove ${meal.name} from ${day} ${type}`}
                          title="Remove meal"
                          onClick={() => removeFromPlanner(day, type)}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
