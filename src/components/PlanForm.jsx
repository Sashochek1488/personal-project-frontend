import { useState } from "react";
import { Link } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { getIngredients } from "../utils/recipe.js";
import { validatePlanForm } from "../utils/validation.js";
import { DAYS, MEAL_TYPES } from "../utils/constants.js";

function PlanForm({ meal }) {
  const [plan, setPlan] = useLocalStorage("plan", []);
  const [day, setDay] = useState("");
  const [mealType, setMealType] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  function handleDayChange(event) {
    setDay(event.target.value);
    setErrors({ ...errors, day: "", common: "" });
    setSuccess("");
  }

  function handleMealTypeChange(event) {
    setMealType(event.target.value);
    setErrors({ ...errors, mealType: "", common: "" });
    setSuccess("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validatePlanForm(day, mealType, plan, meal.idMeal);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setSuccess("");
      return;
    }

    const entry = {
      id: Date.now(),
      mealId: meal.idMeal,
      name: meal.strMeal,
      day: day,
      mealType: mealType,
      ingredients: getIngredients(meal),
    };
    setPlan([...plan, entry]);
    setSuccess("Додано в меню: " + day + ", " + mealType.toLowerCase());
    setDay("");
    setMealType("");
  }

  return (
    <form className="plan-form" onSubmit={handleSubmit} noValidate>
      <h2>Додати в меню на тиждень</h2>

      <div className="form-row">
        <label htmlFor="plan-day">День</label>
        <select id="plan-day" value={day} onChange={handleDayChange}>
          <option value="">Оберіть день</option>
          {DAYS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        {errors.day && <p className="field-error">{errors.day}</p>}
      </div>

      <div className="form-row">
        <label htmlFor="plan-meal-type">Прийом їжі</label>
        <select id="plan-meal-type" value={mealType} onChange={handleMealTypeChange}>
          <option value="">Оберіть прийом їжі</option>
          {MEAL_TYPES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        {errors.mealType && <p className="field-error">{errors.mealType}</p>}
      </div>

      {errors.common && <p className="field-error">{errors.common}</p>}

      <button type="submit" className="btn">
        Додати в меню
      </button>

      {success && (
        <p className="success">
          {success}. <Link to="/planner">Відкрити меню</Link>
        </p>
      )}
    </form>
  );
}

export default PlanForm;
