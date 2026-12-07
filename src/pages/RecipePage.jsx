import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { getMealById } from "../services/mealApi.js";
import { getIngredients, splitInstructions } from "../utils/recipe.js";
import PlanForm from "../components/PlanForm.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import EmptyMessage from "../components/EmptyMessage.jsx";

export default function RecipePage() {
  const { id } = useParams();
  const { data: meal, loading, error, retry } = useFetch(() => getMealById(id), [id]);
  const [favorites, setFavorites] = useLocalStorage("favorites", []);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={retry} />;
  if (!meal) {
    return <EmptyMessage text="Рецепт не знайдено." linkTo="/" linkText="До пошуку" />;
  }

  const ingredients = getIngredients(meal);
  const steps = splitInstructions(meal.strInstructions);
  const isFavorite = favorites.some((item) => item.idMeal === meal.idMeal);

  function handleFavorite() {
    if (isFavorite) {
      setFavorites(favorites.filter((item) => item.idMeal !== meal.idMeal));
    } else {
      const short = {
        idMeal: meal.idMeal,
        strMeal: meal.strMeal,
        strMealThumb: meal.strMealThumb,
      };
      setFavorites([...favorites, short]);
    }
  }

  return (
    <article className="recipe">
      <div className="recipe-top">
        <img src={meal.strMealThumb} alt={meal.strMeal} />
        <div>
          <h1>{meal.strMeal}</h1>
          <p className="muted">
            Категорія: {meal.strCategory} • Кухня: {meal.strArea}
          </p>
          <button
            className={isFavorite ? "btn btn-light" : "btn"}
            onClick={handleFavorite}
          >
            {isFavorite ? "Видалити з обраних" : "Додати в обрані"}
          </button>
          {meal.strYoutube && (
            <p>
              <a href={meal.strYoutube} target="_blank" rel="noreferrer">
                Дивитись відео на YouTube
              </a>
            </p>
          )}
        </div>
      </div>

      <div className="recipe-body">
        <section>
          <h2>Інгредієнти</h2>
          <ul className="ingredients">
            {ingredients.map((item, index) => (
              <li key={index}>
                <span>{item.name}</span>
                <span className="muted">{item.measure}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Приготування</h2>
          {steps.map((step, index) => (
            <p key={index}>{step}</p>
          ))}
        </section>
      </div>

      <PlanForm meal={meal} />
    </article>
  );
}


