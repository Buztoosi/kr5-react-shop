/* ======================================================================
   Утилиты для товаров. Логика расчётов продолжается из КР №4:
   та же формула цены со скидкой и те же категории магазина «El Papel».
   ====================================================================== */

// Изображения товаров: Vite собирает все файлы из src/assets/products
// и выдаёт готовые URL (с учётом base при сборке).
const productImages = import.meta.glob("../assets/products/*.jpg", {
  eager: true,
  import: "default",
});

export const CATEGORY_LABELS = {
  writing: "Письменные принадлежности",
  paper: "Бумага и блокноты",
  organizers: "Органайзеры и папки",
  tools: "Инструменты",
};

export function getCategoryLabel(category) {
  return CATEGORY_LABELS[category] ?? category;
}

/** 180 → «180 руб.» */
export function formatPrice(value) {
  return `${Math.round(value)} руб.`;
}

/** Цена со скидкой: 320 и 15 → 272. */
export function calculateFinalPrice(price, discountPercent) {
  const discount = price * (discountPercent / 100);
  return Math.round(price - discount);
}

export function getProductStatus(isAvailable) {
  return isAvailable ? "В наличии" : "Нет в наличии";
}

/** Возвращает URL картинки товара по имени файла из products.json. */
export function getProductImage(fileName) {
  const key = `../assets/products/${fileName}`;
  return productImages[key] ?? null;
}

export const SORT_OPTIONS = [
  { value: "title", label: "По названию (А–Я)" },
  { value: "price-asc", label: "Сначала дешевле" },
  { value: "price-desc", label: "Сначала дороже" },
];

/** Сортировка по названию (русская локаль) или по итоговой цене. */
export function sortProducts(products, mode) {
  const sorted = [...products];
  if (mode === "price-asc" || mode === "price-desc") {
    return sorted.sort((a, b) => {
      const priceA = calculateFinalPrice(a.price, a.discountPercent);
      const priceB = calculateFinalPrice(b.price, b.discountPercent);
      return mode === "price-asc" ? priceA - priceB : priceB - priceA;
    });
  }
  return sorted.sort((a, b) => a.title.localeCompare(b.title, "ru"));
}
