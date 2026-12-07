import { Link } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage.js";
import WeekPlan from "../components/WeekPlan.jsx";
import EmptyMessage from "../components/EmptyMessage.jsx";

export default function PlannerPage() {
  const [plan, setPlan] = useLocalStorage("plan", []);

  function handleRemove(id) {
    setPlan(plan.filter((entry) => entry.id !== id));
  }

  return (
    <>
      <h1>Меню на тиждень</h1>
      {plan.length === 0 ? (
        <EmptyMessage
          text="Меню порожнє. Відкрийте рецепт і додайте його на потрібний день."
          linkTo="/"
          linkText="Знайти рецепти"
        />
      ) : (
        <>
          <p>
            Щоб додати ще страву, відкрийте її рецепт. Інгредієнти зібрані у{" "}
            <Link to="/shopping">списку покупок</Link>.
          </p>
          <WeekPlan plan={plan} onRemove={handleRemove} />
        </>
      )}
    </>
  );
}

