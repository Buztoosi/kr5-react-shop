/* Корзина (самостоятельная доработка №1 и №2): список позиций,
   изменение количества, удаление, очистка и расчёт итоговой суммы.
   Состояние живёт в CartContext и сохраняется в localStorage. */

import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../utils/productUtils.js";

export default function CartPage() {
  const { items, totalCount, totalPrice, setQty, removeItem, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <section className="page">
        <h1>Корзина</h1>
        <p className="page-message">
          Корзина пуста. Загляните в <Link to="/catalog">каталог</Link> — там
          ручки, блокноты и другие товары «El Papel».
        </p>
      </section>
    );
  }

  return (
    <section className="page">
      <h1>Корзина</h1>
      <p className="page-subtitle">Позиций: {items.length} · товаров: {totalCount}</p>

      <ul className="cart__list">
        {items.map((item) => (
          <li key={item.id} className="cart__row">
            <div className="cart__info">
              <span className="cart__title">{item.title}</span>
              <span className="cart__unit">{formatPrice(item.price)} за шт.</span>
            </div>
            <div className="cart__qty" aria-label={`Количество: ${item.qty}`}>
              <button
                type="button"
                onClick={() => setQty(item.id, item.qty - 1)}
                aria-label={`Уменьшить количество «${item.title}»`}
              >
                −
              </button>
              <span className="cart__qty-value">{item.qty}</span>
              <button
                type="button"
                onClick={() => setQty(item.id, item.qty + 1)}
                aria-label={`Увеличить количество «${item.title}»`}
              >
                +
              </button>
            </div>
            <span className="cart__sum">{formatPrice(item.price * item.qty)}</span>
            <button
              type="button"
              className="cart__remove"
              onClick={() => removeItem(item.id)}
              aria-label={`Удалить «${item.title}» из корзины`}
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      <div className="cart__footer">
        <p className="cart__total">
          Итого: <strong>{formatPrice(totalPrice)}</strong>
        </p>
        <div className="cart__actions">
          <button className="button button--secondary" type="button" onClick={clearCart}>
            Очистить корзину
          </button>
          <Link className="button button--primary" to="/order">
            Оформить заявку
          </Link>
        </div>
      </div>
    </section>
  );
}
