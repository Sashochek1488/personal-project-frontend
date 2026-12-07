import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          Сервіс рецептів
        </Link>
        <nav className="nav">
          <NavLink to="/" end>
            Пошук
          </NavLink>
          <NavLink to="/favorites">Обрані</NavLink>
          <NavLink to="/planner">Меню на тиждень</NavLink>
          <NavLink to="/shopping">Список покупок</NavLink>
        </nav>
      </div>
    </header>
  );
}

