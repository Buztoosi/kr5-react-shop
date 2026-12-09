/* Шапка SPA: логотип-ссылка, навигация через NavLink (подсветка активного
   маршрута) и счётчик корзины из CartContext. */

import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

const NAV_ITEMS = [
  { to: "/", label: "Главная", end: true },
  { to: "/catalog", label: "Каталог" },
  { to: "/cart", label: "Корзина", isCart: true },
  { to: "/order", label: "Заявка" },
];

export default function Header() {
  const { totalCount } = useCart();

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__brand">
          El&nbsp;Papel
          <span className="header__brand-badge">SPA</span>
        </Link>
        <nav className="header__nav" aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `header__link${isActive ? " header__link--active" : ""}`
              }
            >
              {item.label}
              {item.isCart && (
                <span className="header__badge" aria-label={`Товаров в корзине: ${totalCount}`}>
                  {totalCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
