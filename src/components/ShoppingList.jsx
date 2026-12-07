export default function ShoppingList({ items, bought, onToggle }) {
  return (
    <ul className="shopping">
      {items.map((item) => {
        const isBought = bought.includes(item.key);
        return (
          <li key={item.key} className={isBought ? "bought" : ""}>
            <label>
              <input
                type="checkbox"
                checked={isBought}
                onChange={() => onToggle(item.key)}
              />
              <span>{item.name}</span>
            </label>
            <span className="muted">{item.measures.join(", ")}</span>
          </li>
        );
      })}
    </ul>
  );
}