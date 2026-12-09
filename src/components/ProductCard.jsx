/* Карточка товара: изображение, категория, название, рейтинг, цена
   со скидкой, статус наличия и кнопка добавления в корзину.
   Название и картинка ведут на страницу товара /catalog/:productId. */

import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import {
  calculateFinalPrice,
  formatPrice,
  getCategoryLabel,
  getProductImage,
  getProductStatus,
} from "../utils/productUtils.js";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const finalPrice = calculateFinalPrice(product.price, product.discountPercent);
  const image = getProductImage(product.image);

  return (
    <article className="card">
      <Link to={`/catalog/${product.id}`} className="card__media" aria-label={product.title}>
        {image ? (
          <img src={image} alt={product.title} loading="lazy" />
        ) : (
          <span className="card__media-fallback" aria-hidden="true">
            {product.title.slice(0, 1)}
          </span>
        )}
      </Link>
      <div className="card__body">
        <p className="card__category">{getCategoryLabel(product.category)}</p>
        <h3 className="card__title">
          <Link to={`/catalog/${product.id}`}>{product.title}</Link>
        </h3>
        <p className="card__rating" aria-label={`Рейтинг товара: ${product.rating}`}>
          ★ {product.rating.toFixed(1)}
        </p>
        <p className="card__price">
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
        <button
          className="button button--primary"
          type="button"
          disabled={!product.isAvailable}
          onClick={() => addItem({ ...product, price: finalPrice })}
        >
          {product.isAvailable ? "В корзину" : "Нет в наличии"}
        </button>
      </div>
    </article>
  );
}
