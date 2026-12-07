const BASE_URL = "https://www.themealdb.com/api/json/v1";
const API_KEY = import.meta.env.VITE_MEALDB_API_KEY;

const FILTERS = {
  category: { letter: "c", field: "strCategory" },
  area: { letter: "a", field: "strArea" },
  ingredient: { letter: "i", field: "strIngredient" },
};

async function request(path) {
  if(!API_KEY) {
    throw new Error("Не задано ключ API. Створіть файл .env (див. README).");
  }
  let response;
  try {
    response = await fetch(BASE_URL + "/" + API_KEY + path);
  } catch (error) {
    throw new Error("Не вдалося з’єднатися з сервером. Перевірте інтернет.");
  }
  if (!response.ok) {
    throw new Error("Сервер повернув помилку " + response.status);
  }
  return response.json();
}
function toArray(meals) {
  return Array.isArray(meals) ? meals : [];
}

export async function searchMealsByName(name) {
  const data = await request("/search.php?s=" + encodeURIComponent(name));
  return toArray(data.meals);
}

export async function getMealById(id) {
  const data = await request("/lookup.php?i=" + encodeURIComponent(id));
  const meals = toArray(data.meals);
  return meals.length > 0 ? meals[0] : null;
}


export async function getCategories() {
  const data = await request("/categories.php");
  return toArray(data.categories);
}

export async function getFilterOptions(type) {
  const filter = FILTERS[type];
  const data = await request("/list.php?" + filter.letter + "=list");
  return toArray(data.meals).map((item) => item[filter.field]);
}

export async function filterMeals(type, value) {
  const filter = FILTERS[type];
  const text = type === "ingredient" ? value.replaceAll(" ", "_") : value;
  const data = await request(
    "/filter.php?" + filter.letter + "=" + encodeURIComponent(text)
  );
  return toArray(data.meals);
}