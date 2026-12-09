/* Панель управления каталогом: поиск по названию, фильтр по категории
   и сортировка. Компонент «глупый» — все значения и обработчики приходят
   через props из CatalogPage. */

import { CATEGORY_LABELS, SORT_OPTIONS } from "../utils/productUtils.js";

export default function CatalogControls({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  sort,
  onSortChange,
  categories,
}) {
  return (
    <div className="controls">
      <label className="controls__field">
        <span className="controls__label">Поиск по названию</span>
        <input
          className="controls__input"
          type="search"
          placeholder="Например: ручка"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>

      <label className="controls__field">
        <span className="controls__label">Категория</span>
        <select
          className="controls__input"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="all">Все категории</option>
          {categories.map((categoryKey) => (
            <option key={categoryKey} value={categoryKey}>
              {CATEGORY_LABELS[categoryKey]}
            </option>
          ))}
        </select>
      </label>

      <label className="controls__field">
        <span className="controls__label">Сортировка</span>
        <select
          className="controls__input"
          value={sort}
          onChange={(event) => onSortChange(event.target.value)}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
