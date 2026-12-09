/* ======================================================================
   Валидация формы заявки (требование раздела 10 методички + доработка).
   alert() не используется: ошибки возвращаются строками и выводятся
   под полями формы.
   ====================================================================== */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Российские форматы: +7 926 123-45-67, 8(926)123-45-67, 89261234567.
const PHONE_RE = /^(\+7|8)[\s(-]*\d{3}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}$/;

export function validateName(value) {
  const name = value.trim();
  if (!name) return "Введите имя.";
  if (name.length < 2) return "Имя должно быть не короче 2 символов.";
  return "";
}

export function validateEmail(value) {
  const email = value.trim();
  if (!email) return "Введите e-mail.";
  if (!EMAIL_RE.test(email)) return "Некорректный e-mail. Пример: ivanov@mail.ru";
  return "";
}

export function validatePhone(value) {
  const phone = value.trim();
  if (!phone) return "Введите телефон.";
  if (!PHONE_RE.test(phone)) return "Некорректный телефон. Пример: +7 926 123-45-67";
  return "";
}

export function validateAgreement(isChecked) {
  return isChecked ? "" : "Нужно согласие на обработку персональных данных.";
}

/** Проверяет всю форму, возвращает объект ошибок {поле: текст}. */
export function validateOrderForm(values) {
  return {
    name: validateName(values.name),
    email: validateEmail(values.email),
    phone: validatePhone(values.phone),
    agreement: validateAgreement(values.agreement),
  };
}

export function hasErrors(errors) {
  return Object.values(errors).some(Boolean);
}
