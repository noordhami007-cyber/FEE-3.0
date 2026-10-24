import { useState } from "react";
import { DAYS, MEAL_TYPES } from "../data/mealOptions";

export default function PlannerModal({ recipe, onClose, onAdd }) {
  const [day, setDay] = useState("Monday");
  const [mealType, setMealType] = useState("Breakfast");

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="planner-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <span className="section-kicker">ADD TO YOUR WEEK</span>

        <h2>{recipe.name}</h2>
        <p>Choose where you want this recipe to appear.</p>

        <div className="planner-selects">
          <div className="input-group">
            <label>Day</label>

            <select value={day} onChange={(e) => setDay(e.target.value)}>
              {DAYS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label>Meal</label>

            <select
              value={mealType}
              onChange={(e) => setMealType(e.target.value)}
            >
              {MEAL_TYPES.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          className="primary-btn full-btn"
          onClick={() => onAdd(day, mealType)}
        >
          Add to {day} · {mealType}
        </button>
      </div>
    </div>
  );
}

