/* ======================================================================
   Состояние корзины приложения (самостоятельная доработка №1 и №3).
   Доступ через хук useCart() из любого компонента.
   Корзина сохраняется в localStorage, поэтому переживает перезагрузку
   и переходы между маршрутами SPA.
   ====================================================================== */

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const CART_KEY = "kr5-cart";

function loadCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // Повреждённые данные или приватный режим — начинаем с пустой корзины.
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  // Каждое изменение корзины сразу пишется в localStorage.
  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      // localStorage недоступен — корзина работает только в памяти.
    }
  }, [items]);

  const cartApi = useMemo(
    () => ({
      items,
      totalCount: items.reduce((sum, item) => sum + item.qty, 0),
      totalPrice: items.reduce((sum, item) => sum + item.price * item.qty, 0),
      /** Добавляет товар; если он уже в корзине — увеличивает количество. */
      addItem(product) {
        setItems((prev) => {
          const existing = prev.find((item) => item.id === product.id);
          if (existing) {
            return prev.map((item) =>
              item.id === product.id ? { ...item, qty: item.qty + 1 } : item
            );
          }
          return [
            ...prev,
            {
              id: product.id,
              title: product.title,
              price: product.price, // цена с учётом скидки
              qty: 1,
            },
          ];
        });
      },
      /** Меняет количество позиции (минимум 1). */
      setQty(id, qty) {
        setItems((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, qty: Math.max(1, Number(qty) || 1) } : item
          )
        );
      },
      /** Удаляет позицию из корзины. */
      removeItem(id) {
        setItems((prev) => prev.filter((item) => item.id !== id));
      },
      /** Полностью очищает корзину. */
      clearCart() {
        setItems([]);
      },
    }),
    [items]
  );

  return <CartContext.Provider value={cartApi}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart должен вызываться внутри <CartProvider>.");
  }
  return context;
}
