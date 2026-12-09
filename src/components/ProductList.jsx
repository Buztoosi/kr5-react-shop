/* Сетка карточек товаров + пустое состояние + skeleton во время загрузки.
   Используется в CatalogPage. */

import ProductCard from "./ProductCard.jsx";

export default function ProductList({ products, loading = false, emptyText }) {
  if (loading) {
    // Skeleton-загрузка (самостоятельная доработка): 6 карточек-заглушек.
    return (
      <ul className="product-list" aria-label="Загрузка товаров">
        {Array.from({ length: 6 }, (_, index) => (
          <li key={`skeleton-${index}`} className="product-list__item">
            <div className="card card--skeleton" aria-hidden="true">
              <div className="card__media skeleton-block" />
              <div className="card__body">
                <div className="skeleton-block skeleton-line" />
                <div className="skeleton-block skeleton-line skeleton-line--wide" />
                <div className="skeleton-block skeleton-line" />
                <div className="skeleton-block skeleton-button" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  if (products.length === 0) {
    return <p className="catalog__empty">{emptyText}</p>;
  }

  return (
    <ul className="product-list">
      {products.map((product) => (
        <li key={product.id} className="product-list__item">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
