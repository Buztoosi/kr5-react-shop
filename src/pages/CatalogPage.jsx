/* Каталог товаров: загрузка через API-слой (useEffect), поиск по названию,
   фильтр по категории и сортировка (useMemo). Состояния: загрузка
   (skeleton), ошибка с повторной загрузкой, пустой результат. */

import { useEffect, useMemo, useState } from "react";
import { getProducts } from "../api/productsApi.js";
import CatalogControls from "../components/CatalogControls.jsx";
import ProductList from "../components/ProductList.jsx";
import { sortProducts } from "../utils/productUtils.js";

export default function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [errorText, setErrorText] = useState("");

  // Управление каталогом
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("title");

  function loadProducts() {
    let cancelled = false;
    setStatus("loading");
    setErrorText("");
    getProducts()
      .then((data) => {
        if (cancelled) return;
        setProducts(data);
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
  }

  // Загрузка при монтировании; StrictMode повторит запрос в dev — это нормально.
  useEffect(() => loadProducts(), []);

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesQuery = product.title.toLowerCase().includes(query);
      const matchesCategory = category === "all" || product.category === category;
      return matchesQuery && matchesCategory;
    });
    return sortProducts(filtered, sort);
  }, [products, search, category, sort]);

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))],
    [products]
  );

  if (status === "error") {
    return (
      <section className="page">
        <h1>Каталог товаров</h1>
        <div className="state state--error" role="alert">
          <p>{errorText || "Не удалось загрузить товары."}</p>
          <button className="button button--secondary" type="button" onClick={loadProducts}>
            Повторить загрузку
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <h1>Каталог товаров</h1>
      <p className="page-subtitle">
        {status === "loading"
          ? "Загружаем товары…"
          : `Найдено товаров: ${visibleProducts.length} из ${products.length}`}
      </p>
      <CatalogControls
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        sort={sort}
        onSortChange={setSort}
        categories={categories}
      />
      <ProductList
        products={visibleProducts}
        loading={status === "loading"}
        emptyText="По вашему запросу ничего не найдено. Измените поиск или категорию."
      />
    </section>
  );
}
