import { Link } from "react-router-dom";
import { DAYS, MEAL_TYPES } from "../utils/constants.js";

export default function WeekPlan({ plan, onRemove }) {
  return (
    <div className="week">
      {DAYS.map((day) => (
        <section className="plan-day" key={day}>
          <h2>{day}</h2>

          {MEAL_TYPES.map((type) => {
            const items = plan.filter(
              (entry) => entry.day === day && entry.mealType === type
            );
            return (
              <div className="plan-slot" key={type}>
                <h3>{type}</h3>
                {items.length === 0 ? (
                  <span className="muted">Немає страв</span>
                ) : (
                  <ul>
                    {items.map((item) => (
                      <li key={item.id}>
                        <Link to={"/recipe/" + item.mealId}>{item.name}</Link>
                        <button
                          className="link-button"
                          onClick={() => onRemove(item.id)}
                        >
                          Видалити
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}


