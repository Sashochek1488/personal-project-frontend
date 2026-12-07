import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import HomePage from "./pages/HomePage.jsx";
import RecipePage from "./pages/RecipePage.jsx";
import FavoritesPage from "./pages/FavoritesPage.jsx";
import PlannerPage from "./pages/PlannerPage.jsx";
import ShoppingPage from "./pages/ShoppingPage.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/recipe/:id" element={<RecipePage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/planner" element={<PlannerPage />} />
          <Route path="/shopping" element={<ShoppingPage />} />
        </Routes>
      </main>
    </>
  );
}


