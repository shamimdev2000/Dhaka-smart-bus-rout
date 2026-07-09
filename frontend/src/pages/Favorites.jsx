import { useEffect, useState } from "react";
import { FiHeart, FiTrash2 } from "react-icons/fi";
import { fetchFavorites, removeFavorite } from "../services/favoriteService.js";
import { getSessionId } from "../utils/session.js";
import BusCard from "../components/BusCard.jsx";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    fetchFavorites(getSessionId())
      .then(setFavorites)
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleRemove = async (id) => {
    await removeFavorite(id);
    load();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-extrabold mb-6 flex items-center gap-2">
        <FiHeart className="text-red-500" /> Your Favorites
      </h1>

      {loading && <p className="text-gray-400">Loading...</p>}

      {!loading && favorites.length === 0 && (
        <p className="text-gray-400">
          You haven't favorited any buses yet. Browse buses and tap the heart
          icon to save them here.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {favorites
          .filter((f) => f.itemType === "bus" && f.bus)
          .map((f) => (
            <div key={f._id} className="relative">
              <BusCard bus={f.bus} />
              <button
                onClick={() => handleRemove(f._id)}
                className="absolute top-3 right-3 bg-white/90 dark:bg-gray-900/90 p-2 rounded-full shadow hover:text-red-500"
                aria-label="Remove favorite"
              >
                <FiTrash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Favorites;
