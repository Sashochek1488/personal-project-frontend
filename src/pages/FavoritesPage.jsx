import useLocalStorage from "../hooks/useLocalStorage.js";
import RecipeGrid from "../components/RecipeGrid.jsx";
import EmptyMessage from "../components/EmptyMessage.jsx";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useLocalStorage("favorites", []);

  function handleRemove(id) {
    setFavorites(favorites.filter((meal) => meal.idMeal !== id));
  }

  return (
    <>
      <h1>Обрані рецепти</h1>
      {favorites.length === 0 ? (
        <EmptyMessage
          text="Ви ще не додали жодного рецепта в обрані."
          linkTo="/"
          linkText="Знайти рецепти"
        />
      ) : (
        <RecipeGrid meals={favorites} onRemove={handleRemove} />
      )}
    </>
  );
}


