/* Страница 404: показывается для любого несуществующего маршрута
   (маршрут * в App.jsx). */

import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="page notfound">
      <h1>404</h1>
      <p className="page-message">
        Такой страницы в магазине нет — возможно, адрес введён с опечаткой.
      </p>
      <Link className="button button--primary" to="/">
        На главную
      </Link>
    </section>
  );
}
