/* Форма заявки (раздел 10 методички): управляемая форма, валидация
   без alert(), вывод ошибок под полями, имитация отправки на backend
   и черновик в localStorage с корректной очисткой. */

import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getProducts } from "../api/productsApi.js";
import FormField from "../components/FormField.jsx";
import { hasErrors, validateOrderForm } from "../utils/formValidation.js";
import { calculateFinalPrice, formatPrice } from "../utils/productUtils.js";

const DRAFT_KEY = "kr5-order-draft";

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  productId: "",
  comment: "",
  agreement: false,
};

function loadDraft() {
  try {
    const parsed = JSON.parse(localStorage.getItem(DRAFT_KEY));
    return parsed ? { ...EMPTY_FORM, ...parsed } : { ...EMPTY_FORM };
  } catch {
    return { ...EMPTY_FORM };
  }
}

export default function OrderPage() {
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState(loadDraft);
  const [errors, setErrors] = useState({});
  const [sendState, setSendState] = useState("idle"); // idle | sending | success
  const [products, setProducts] = useState([]);
  const [draftRestored, setDraftRestored] = useState(() =>
    Boolean(localStorage.getItem(DRAFT_KEY))
  );

  // Товар, выбранный на странице товара: /order?product=2
  useEffect(() => {
    const fromQuery = searchParams.get("product");
    if (fromQuery) {
      setValues((prev) => ({ ...prev, productId: fromQuery }));
    }
  }, [searchParams]);

  // Список товаров для поля «Товар или тема заявки».
  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => {
        // Поле необязательное — при ошибке загрузки остаётся ручной ввод темы.
      });
  }, []);

  // Черновик сохраняется при каждом изменении и очищается после успеха.
  useEffect(() => {
    if (sendState === "success") {
      return; // ключ уже удалён обработчиком успешной отправки
    }
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(values));
    } catch {
      // localStorage недоступен — форма работает без черновика.
    }
  }, [values, sendState]);

  function handleChange(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
    // Ошибка поля сбрасывается, как только пользователь исправляет ввод.
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleAgreementChange(isChecked) {
    setValues((prev) => ({ ...prev, agreement: isChecked }));
    setErrors((prev) => ({ ...prev, agreement: "" }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateOrderForm(values);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) {
      return;
    }
    setSendState("sending");
    // Имитация запроса к backend: здесь будет POST /api/orders.
    setTimeout(() => {
      setSendState("success");
      setValues({ ...EMPTY_FORM });
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {
        // игнорируем
      }
    }, 900);
  }

  if (sendState === "success") {
    return (
      <section className="page">
        <h1>Заявка подготовлена</h1>
        <div className="state state--success" role="status">
          <p>
            Форма прошла валидацию и «отправлена» (имитация запроса). Менеджер
            «El Papel» свяжется с вами по указанным контактам.
          </p>
          <p className="state__note">Черновик формы очищен.</p>
        </div>
        <div className="home__actions">
          <Link className="button button--primary" to="/catalog">
            Вернуться в каталог
          </Link>
          <Link className="button button--secondary" to="/">
            На главную
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <h1>Форма заявки</h1>
      <p className="page-subtitle">
        Заполните контакты — менеджер поможет подобрать канцтовары и рассчитает
        доставку.
      </p>
      {draftRestored && (
        <p className="draft-note">Черновик формы восстановлен из localStorage.</p>
      )}

      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <FormField
          label="Имя"
          name="name"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="Иван"
          autoComplete="name"
        />
        <FormField
          label="E-mail"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="ivanov@mail.ru"
          autoComplete="email"
        />
        <FormField
          label="Телефон"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={handleChange}
          error={errors.phone}
          placeholder="+7 926 123-45-67"
          autoComplete="tel"
          hint="Российский формат: +7… или 8…, 11 цифр."
        />

        <div className="field">
          <label className="field__label" htmlFor="field-productId">
            Товар или тема заявки
          </label>
          <select
            id="field-productId"
            name="productId"
            className="field__input"
            value={values.productId}
            onChange={(event) => handleChange("productId", event.target.value)}
          >
            <option value="">Без конкретного товара (общая тема)</option>
            {products.map((product) => {
              const finalPrice = calculateFinalPrice(
                product.price,
                product.discountPercent
              );
              return (
                <option key={product.id} value={String(product.id)}>
                  {product.title} — {formatPrice(finalPrice)}
                </option>
              );
            })}
          </select>
        </div>

        <FormField
          label="Комментарий"
          name="comment"
          value={values.comment}
          onChange={handleChange}
          placeholder="Что нужно заказать, количество, пожелания по доставке"
          textarea
        />

        <div className="field field--checkbox">
          <label className="field__checkbox">
            <input
              type="checkbox"
              name="agreement"
              checked={values.agreement}
              onChange={(event) => handleAgreementChange(event.target.checked)}
              aria-invalid={Boolean(errors.agreement)}
            />
            <span>Согласен(на) на обработку персональных данных</span>
          </label>
          {errors.agreement && (
            <p className="field__error" role="alert">
              {errors.agreement}
            </p>
          )}
        </div>

        <button
          className="button button--primary order-form__submit"
          type="submit"
          disabled={sendState === "sending"}
        >
          {sendState === "sending" ? "Отправляем…" : "Отправить заявку"}
        </button>
      </form>
    </section>
  );
}
