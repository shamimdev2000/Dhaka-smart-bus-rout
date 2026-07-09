import { useState } from "react";
import { motion } from "framer-motion";
import { FiRefreshCw, FiSearch } from "react-icons/fi";
import StationInput from "./StationInput.jsx";

/**
 * Google-Maps-style from/to search bar with a swap button.
 * Calls onSearch(fromStation, toStation) when the user submits.
 */
const SearchForm = ({ onSearch, loading }) => {
  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!from || !to) return;
    onSearch(from, to);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-900 rounded-xl2 shadow-card p-5 sm:p-6 flex flex-col sm:flex-row items-stretch sm:items-end gap-3"
    >
      <StationInput
        label="From"
        value={from}
        onSelect={setFrom}
        placeholder="Starting station"
      />

      <button
        type="button"
        onClick={handleSwap}
        className="self-center shrink-0 w-10 h-10 rounded-full bg-primary-50 dark:bg-gray-800 text-primary-600 flex items-center justify-center hover:rotate-180 transition-transform duration-300"
        aria-label="Swap stations"
      >
        <FiRefreshCw />
      </button>

      <StationInput
        label="To"
        value={to}
        onSelect={setTo}
        placeholder="Destination station"
      />

      <motion.button
        whileTap={{ scale: 0.96 }}
        type="submit"
        disabled={!from || !to || loading}
        className="shrink-0 flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-xl transition"
      >
        <FiSearch />
        {loading ? "Searching..." : "Search"}
      </motion.button>
    </form>
  );
};

export default SearchForm;
