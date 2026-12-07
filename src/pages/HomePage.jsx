import { useSearchParams } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import { searchMealsByName, filterMeals } from "../services/mealApi.js";
import SearchBar from "../components/SearchBar.jsx";
import CategoryList from "../components/CategoryList.jsx";
import RecipeGrid from "../components/RecipeGrid.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import EmptyMessage from "../components/EmptyMessage.jsx";

export default function HomePage() {
  const [params, setParams] = useSearchParams();

  const query = params.get("q") || "";
  let filterType = "";
  let filterValue = "";
  if (params.get("category")) {
    filterType = "category";
    filterValue = params.get("category");
  } else if (params.get("area")) {
    filterType = "area";
    filterValue = params.get("area");
  } else if (params.get("ingredient")) {
    filterType = "ingredient";
    filterValue = params.get("ingredient");
  }

  const hasSearch = query !== "" || filterValue !== "";

  function loadMeals() {
    if (query !== "") return searchMealsByName(query);
    if (filterValue !== "") return filterMeals(filterType, filterValue);
    return Promise.resolve([]);
  }

  const { data: meals, loading, error, retry } = useFetch(loadMeals, [
    query,
    filterType,
    filterValue,
  ]);

  function handleSearch(text) {
    setParams({ q: text });
  }

  function handleFilter(type, value) {
    setParams({ [type]: value });
  }

  function renderResults() {
    if (loading) return <Loader />;
    if (error) return <ErrorMessage message={error} onRetry={retry} />;
    if (meals.length === 0) {
      return <EmptyMessage text="Нічого не знайдено. Спробуйте інший запит або фільтр." />;
    }
    return (
      <>
        <p className="muted">Знайдено страв: {meals.length}</p>
        <RecipeGrid meals={meals} />
      </>
    );
  }

  return (
    <>
      <section className="hero">
        <h1>Що приготуємо сьогодні?</h1>
        <SearchBar
          query={query}
          filterType={filterType}
          filterValue={filterValue}
          onSearch={handleSearch}
          onFilter={handleFilter}
        />
      </section>

      {hasSearch ? (
        renderResults()
      ) : (
        <CategoryList onSelect={(name) => handleFilter("category", name)} />
      )}
    </>
  );
}


