export function getIngredients(meal) {
  const result = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal["strIngredient" + i];
    const measure = meal["strMeasure" + i];
    if (name && name.trim() !== "") {
      result.push({
        name: name.trim(),
        measure: measure ? measure.trim() : "",
      });
    }
  }
  return result;
}

export function splitInstructions(text) {
  if (!text) return [];
  return text.split(/\r?\n/).filter((line) => line.trim() !== "");
}
