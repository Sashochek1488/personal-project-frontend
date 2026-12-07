import useLocalStorage from "../hooks/useLocalStorage.js";
import { buildShoppingList } from "../utils/shopping.js";
import ShoppingList from "../components/ShoppingList.jsx";
import EmptyMessage from "../components/EmptyMessage.jsx";

export default function ShoppingPage() {
  const [plan] = useLocalStorage("plan", []);
  const [bought, setBought] = useLocalStorage("bought", []);

  const items = buildShoppingList(plan);
  const boughtCount = items.filter((item) => bought.includes(item.key)).length;

  function handleToggle(key) {
    if (bought.includes(key)) {
      setBought(bought.filter((item) => item !== key));
    } else {
      setBought([...bought, key]);
    }
  }

  return (
    <>
      <h1>Список покупок</h1>
      {items.length === 0 ? (
        <EmptyMessage
          text="Список порожній. Заплануйте страви в меню на тиждень."
          linkTo="/"
          linkText="Знайти рецепти"
        />
      ) : (
        <>
          <p className="muted">
            Куплено: {boughtCount} з {items.length}
          </p>
          <ShoppingList items={items} bought={bought} onToggle={handleToggle} />
        </>
      )}
    </>
  );
}
