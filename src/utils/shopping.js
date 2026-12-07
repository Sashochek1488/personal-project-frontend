export function buildShoppingList(plan) {
  const items = {};

  plan.forEach((entry) => {
    entry.ingredients.forEach((ingredient) => {
      const key = ingredient.name.toLowerCase();
      if (!items[key]) {
        items[key] = { key: key, name: ingredient.name, measures: [] };
      }
      if (ingredient.measure !== "") {
        items[key].measures.push(ingredient.measure);
      }
    });
  });

  return Object.values(items).sort((a, b) => a.name.localeCompare(b.name));
}
