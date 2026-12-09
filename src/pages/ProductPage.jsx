/* Страница товара по параметру маршрута /catalog/:productId.
   Несуществующий id (например /catalog/999) показывает «Товар не найден»,
   а не ломает приложение. */

import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../api/productsApi.js";
import { useCart } from "../context/CartContext.jsx";
import {
  calculateFinalPrice,
  formatPrice,
  getCategoryLabel,
  getProductImage,
  getProductStatus,
} from "../utils/productUtils.js";

export default function ProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    getProductById(productId)
      .then((data) => {
        if (cancelled) return;
        setProduct(data);
        setStatus("ready");
      })
      .catch((error) => {
        if (cancelled) return;
        setErrorText(error.message);
        setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [productId]);

  if (status === "loading") {
    return (
      <section className="page">
        <p className="page-message">Загружаем товар…</p>
      </section>
    );
  }

  if (status === "error") {
    return (
      <section className="page">
        <div className="state state--error" role="alert">
          <p>{errorText || "Не удалось загрузить товар."}</p>
          <button
            className="button button--secondary"
            type="button"
            onClick={() => setStatus("loading")}
          >
            Повторить
          </button>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="page">
        <h1>Товар не найден</h1>
        <p className="page-message">
          Товара с таким идентификатором нет в каталоге. Проверьте адрес или
          вернитесь к списку товаров.
        </p>
        <Link className="button button--primary" to="/catalog">
          ← Вернуться в каталог
        </Link>
      </section>
    );
  }

  const finalPrice = calculateFinalPrice(product.price, product.discountPercent);
  const image = getProductImage(product.image);

  return (
    <section className="page product">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/catalog">Каталог</Link>
        <span aria-hidden="true"> / </span>
        <span>{product.title}</span>
      </nav>

      <div className="product__layout">
        <div className="product__media">
          {image ? (
            <img src={image} alt={product.title} />
          ) : (
            <span className="product__media-fallback" aria-hidden="true">
              {product.title.slice(0, 1)}
            </span>
          )}
        </div>

        <div className="product__info">
          <p className="card__category">{getCategoryLabel(product.category)}</p>
          <h1>{product.title}</h1>
          <p className="product__rating">
            ★ {product.rating.toFixed(1)} — рейтинг покупателей
          </p>

          <p className="product__price">
            <strong>{formatPrice(finalPrice)}</strong>
            {product.discountPercent > 0 && (
              <>
                <s>{formatPrice(product.price)}</s>
                <span className="card__discount">−{product.discountPercent}%</span>
              </>
            )}
          </p>

          <p
            className={`card__status ${
              product.isAvailable ? "card__status--ok" : "card__status--off"
            }`}
          >
            {getProductStatus(product.isAvailable)}
          </p>

          <p className="product__description">{product.description}</p>

          <div className="product__actions">
            <button
              className="button button--primary"
              type="button"
              disabled={!product.isAvailable}
              onClick={() => addItem({ ...product, price: finalPrice })}
            >
              {product.isAvailable ? "Добавить в корзину" : "Нет в наличии"}
            </button>
            <button
              className="button button--secondary"
              type="button"
              onClick={() => navigate(`/order?product=${product.id}`)}
            >
              Оформить заявку на этот товар
            </button>
          </div>

          <Link className="product__back" to="/catalog">
            ← Назад в каталог
          </Link>
        </div>
      </div>
    </section>
  );
}
