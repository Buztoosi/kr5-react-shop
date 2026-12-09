/* ======================================================================
   API/mock-слой (требование КР №5, раздел 6.3).
   Сейчас данные читаются из public/products.json — это mock.
   Когда появится backend, достаточно поменять PRODUCTS_URL:
   страницы продолжат работать без изменений.
   ====================================================================== */

const PRODUCTS_URL = "/products.json";

async function requestProducts() {
  const response = await fetch(PRODUCTS_URL);
  if (!response.ok) {
    throw new Error(`Не удалось загрузить товары (статус ${response.status}).`);
  }
  return response.json();
}

/** Возвращает массив всех товаров. */
export async function getProducts() {
  return requestProducts();
}

/** Возвращает товар по id или null, если товара с таким id нет. */
export async function getProductById(productId) {
  const products = await requestProducts();
  return products.find((item) => String(item.id) === String(productId)) ?? null;
}
