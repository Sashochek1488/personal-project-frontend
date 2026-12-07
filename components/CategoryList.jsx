import useFetch from "../hooks/useFetch.js";
import { getCategories } from "../services/mealApi.js";
import Loader from "./Loader.jsx";
import ErrorMessage from "../ErrorMessage.jsx";
import EmptyMessage from "../EmptyMessage.jsx";

export default function CategoryList({ onSelect }) {
  const { data: categories, loading, error, retry } = useFetch(getCategories, []);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={retry} />;
  if (categories.length === 0) return <EmptyMessage text="Категорій немає." />;

  return (
    <section>
      <h2>Категорії</h2>
      <div className="categories">
        {categories.map((category) => (
          <button
            key={category.idCategory}
            className="category"
            onClick={() => onSelect(category.strCategory)}
          >
            <img src={category.strCategoryThumb} alt="" loading="lazy" />
            <span>{category.strCategory}</span>
          </button>
        ))}
      </div>
    </section>
  );
}