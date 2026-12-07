import { Link } from "react-router-dom";

export default function RecipeCard({ meal, onRemove }) {
  return (
    <article className="card">
      <Link to={"/recipe/" + meal.idMeal}>
        <img src={meal.strMealThumb + "/medium"} alt={meal.strMeal} loading="lazy" />
        <h3>{meal.strMeal}</h3>
      </Link>
      {onRemove && (
        <button className="btn btn-light" onClick={() => onRemove(meal.idMeal)}>
          Видалити з обраних
        </button>
      )}
    </article>
  );
}
