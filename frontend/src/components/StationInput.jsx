import { useState, useEffect, useRef } from "react";
import { FiMapPin } from "react-icons/fi";
import useDebounce from "../hooks/useDebounce.js";
import { getStationSuggestions } from "../services/searchService.js";

/**
 * Autocomplete text input for picking a station. Calls onSelect with
 * the full station object ({_id, name, area, location}) once chosen.
 */
const StationInput = ({ label, value, onSelect, placeholder }) => {
  const [query, setQuery] = useState(value?.name || "");
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const debouncedQuery = useDebounce(query, 300);
  const wrapperRef = useRef(null);

  useEffect(() => {
    setQuery(value?.name || "");
  }, [value]);

  useEffect(() => {
    if (!debouncedQuery || debouncedQuery === value?.name) {
      setSuggestions([]);
      return;
    }
    getStationSuggestions(debouncedQuery).then(setSuggestions).catch(() => {});
  }, [debouncedQuery]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative flex-1" ref={wrapperRef}>
      <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">
        {label}
      </label>
      <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 rounded-xl px-3 py-3 border border-gray-200 dark:border-gray-700 focus-within:ring-2 focus-within:ring-primary-500">
        <FiMapPin className="text-primary-600 shrink-0" />
        <input
          type="text"
          value={query}
          placeholder={placeholder}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          className="bg-transparent outline-none w-full text-sm"
        />
      </div>

      {open && suggestions.length > 0 && (
        <ul className="absolute z-30 mt-1 w-full bg-white dark:bg-gray-900 rounded-xl shadow-cardHover border border-gray-100 dark:border-gray-800 max-h-56 overflow-y-auto">
          {suggestions.map((s) => (
            <li key={s._id}>
              <button
                type="button"
                onClick={() => {
                  onSelect(s);
                  setQuery(s.name);
                  setOpen(false);
                }}
                className="w-full text-left px-4 py-2.5 hover:bg-primary-50 dark:hover:bg-gray-800 text-sm flex flex-col"
              >
                <span className="font-medium">{s.name}</span>
                {s.area && <span className="text-xs text-gray-400">{s.area}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StationInput;
