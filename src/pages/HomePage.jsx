/* Главная страница: витрина, преимущества и переходы в каталог/заявку. */

import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

const FEATURES = [
  {
    title: "Тот же магазин «El Papel»",
    text: "Каталог канцтоваров из КР №4 переведён в компонентную архитектуру React: карточки, поиск и корзина работают без перезагрузки страницы.",
  },
  {
    title: "Корзина и черновик заявки не теряются",
    text: "Корзина хранится в localStorage (ключ kr5-cart), черновик формы — в kr5-order-draft. После перезагрузки браузера всё остаётся на месте.",
  },
  {
    title: "Готов к подключению backend",
    text: "Товары приходят через API-слой src/api/productsApi.js. Когда появится сервер, заменяется только адрес в одном файле.",
  },
];

export default function HomePage() {
  const { totalCount } = useCart();

  return (
    <section className="page home">
      <div className="home__hero">
        <p className="home__eyebrow">КР №5 · React + Vite · SPA</p>
        <h1>Интернет-магазин канцтоваров «El Papel»</h1>
        <p className="home__lead">
          Одностраничное приложение: каталог с поиском, фильтрацией и сортировкой,
          страница товара по параметру маршрута, корзина и форма заявки с валидацией.
        </p>
        <div className="home__actions">
          <Link className="button button--primary" to="/catalog">
            Перейти в каталог
          </Link>
          <Link className="button button--secondary" to="/order">
            Оформить заявку
          </Link>
        </div>
        <p className="home__note">
          Сейчас в корзине: <strong>{totalCount}</strong> шт.
        </p>
      </div>

      <ul className="home__features">
        {FEATURES.map((feature) => (
          <li key={feature.title} className="home__feature">
            <h2>{feature.title}</h2>
            <p>{feature.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
