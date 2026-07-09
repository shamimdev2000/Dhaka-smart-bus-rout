import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import SearchForm from "../components/SearchForm.jsx";
import BusCard from "../components/BusCard.jsx";
import LoadingSkeleton from "../components/LoadingSkeleton.jsx";
import { searchBuses } from "../services/searchService.js";
import {
  searchStart,
  searchSuccess,
  searchFailure,
} from "../redux/slices/busSlice.js";

const Home = () => {
  const dispatch = useDispatch();
  const { searchResults, lastSearch, loading, error } = useSelector(
    (state) => state.bus
  );
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (from, to) => {
    setHasSearched(true);
    dispatch(searchStart());
    try {
      const res = await searchBuses(from._id, to._id);
      dispatch(
        searchSuccess({
          data: res.data,
          lastSearch: { fromName: res.from, toName: res.to },
        })
      );
    } catch (err) {
      dispatch(searchFailure(err.message));
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-primary-50 to-transparent dark:from-gray-900 dark:to-transparent">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight"
          >
            Find your bus across Dhaka in seconds
          </motion.h1>
          <p className="mt-3 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Search by station and instantly see which buses connect you from
            source to destination — with live route maps.
          </p>
        </div>
      </section>

      {/* Search */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4">
        <SearchForm onSearch={handleSearch} loading={loading} />
      </section>

      {/* Results */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {lastSearch && (
          <p className="mb-5 text-sm text-gray-500 dark:text-gray-400">
            Showing buses from <strong>{lastSearch.fromName}</strong> to{" "}
            <strong>{lastSearch.toName}</strong>
          </p>
        )}

        {loading && <LoadingSkeleton />}

        {!loading && error && (
          <div className="text-center py-16 text-red-500">{error}</div>
        )}

        {!loading && !error && hasSearched && searchResults.length === 0 && (
          <div className="text-center py-16">
            <p className="text-4xl mb-3">🚏</p>
            <p className="font-semibold">No direct buses found</p>
            <p className="text-sm text-gray-400 mt-1">
              Try a different pair of stations.
            </p>
          </div>
        )}

        {!loading && searchResults.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {searchResults.map((bus) => (
              <BusCard key={bus._id} bus={bus} />
            ))}
          </div>
        )}

        {!hasSearched && !loading && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-4xl mb-3">🗺️</p>
            <p>Select a starting and destination station to begin.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
