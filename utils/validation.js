export function validatePlanForm(day, mealType, plan, mealId) {
  const errors = {};

  if (day === "") {
    errors.day = "Оберіть день тижня";
  }
  if (mealType === "") {
    errors.mealType = "Оберіть прийом їжі";
  }

  // Ту саму страву не можна додати двічі в один день і прийом їжі
  if (day !== "" && mealType !== "") {
    const alreadyAdded = plan.some(
      (item) =>
        item.mealId === mealId && item.day === day && item.mealType === mealType
    );
    if (alreadyAdded) {
      errors.common = "Ця страва вже є в меню на цей день і прийом їжі";
    }
  }

  return errors;
}
