import { useEffect, useState } from "react";
import useFetch from "../hooks/useFetch.js";
import { getFilterOptions } from "../services/mealApi.js";
import { FILTER_TYPES } from "../utils/constants.js";

export default function SearchBar({ query, filterType, filterValue, onSearch, onFilter }) {
  const [text, setText] = useState(query);
  const [error, setError] = useState("");
  const [type, setType] = useState(filterType || "category");
  const options = useFetch(() => getFilterOptions(type), [type]);

  useEffect(() => {
    setText(query);
  }, [query]);

  useEffect(() => {
    if (filterType) setType(filterType);
  }, [filterType]);

  function handleSubmit(event) {
    event.preventDefault();
    if (text.trim() === "") {
      setError("Введіть назву страви");
      return;
    }
    setError("");
    onSearch(text.trim());
  }

  function handleValueChange(event) {
    if (event.target.value !== "") {
      onFilter(type, event.target.value);
    }
  }

  const selectedValue = filterType === type ? filterValue : "";

  return (
    <div className="search-bar">
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Назва страви, наприклад: pasta"
          aria-label="Назва страви"
        />
        <button type="submit" className="btn">
          Знайти
        </button>
      </form>
      {error && <p className="field-error">{error}</p>}

      <div className="filters">
        <label>
          Фільтр:
          <select value={type} onChange={(e) => setType(e.target.value)}>
            {FILTER_TYPES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <select
          value={selectedValue}
          onChange={handleValueChange}
          disabled={options.loading || options.error !== ""}
          aria-label="Значення фільтра"
        >
          <option value="">
            {options.loading ? "Завантаження…" : "Оберіть значення"}
          </option>
          {!options.loading &&
            options.data &&
            options.data.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
        </select>

        {options.error && (
          <span className="field-error">
            Не вдалося завантажити список.{" "}
            <button type="button" className="link-button" onClick={options.retry}>
              Повторити
            </button>
          </span>
        )}
      </div>
    </div>
  );
}


