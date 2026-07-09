import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiArrowLeft, FiClock, FiMapPin, FiHeart } from "react-icons/fi";
import { fetchBus } from "../services/busService.js";
import { addFavorite } from "../services/favoriteService.js";
import { getSessionId } from "../utils/session.js";
import RouteMap from "../components/RouteMap.jsx";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=60";

const BusDetails = () => {
  const { id } = useParams();
  const [bus, setBus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeStationId, setActiveStationId] = useState(null);
  const [favorited, setFavorited] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchBus(id)
      .then((data) => {
        setBus(data);
        const stations = data.route?.stations || [];
        if (stations.length) setActiveStationId(stations[0].station._id);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleFavorite = async () => {
    try {
      await addFavorite({
        sessionId: getSessionId(),
        itemType: "bus",
        bus: id,
      });
      setFavorited(true);
    } catch (err) {
      // Silently ignore duplicate-favorite errors
    }
  };

  if (loading) {
    return <div className="text-center py-24 text-gray-400">Loading bus details...</div>;
  }

  if (error || !bus) {
    return <div className="text-center py-24 text-red-500">{error || "Bus not found"}</div>;
  }

  const stations = bus.route?.stations?.slice().sort((a, b) => a.order - b.order) || [];
  const activeIndex = stations.findIndex((s) => s.station._id === activeStationId);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-primary-600 mb-6"
      >
        <FiArrowLeft /> Back to search
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: info */}
        <div>
          <div className="rounded-xl2 overflow-hidden h-56 mb-5">
            <img
              src={bus.image?.url || FALLBACK_IMAGE}
              alt={bus.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-extrabold">{bus.name}</h1>
              <p className="text-gray-500 text-sm">{bus.busNumber}</p>
            </div>
            <button
              onClick={handleFavorite}
              className={`p-2.5 rounded-full border transition ${
                favorited
                  ? "bg-red-50 border-red-200 text-red-500"
                  : "border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
              aria-label="Favorite this bus"
            >
              <FiHeart className={favorited ? "fill-current" : ""} />
            </button>
          </div>

          <div className="flex items-center gap-4 mt-4 text-sm text-gray-500 dark:text-gray-400">
            <span className="px-3 py-1 rounded-full bg-primary-50 dark:bg-gray-800 text-primary-600 font-semibold">
              {bus.busType}
            </span>
            <span className="flex items-center gap-1">
              <FiClock /> {bus.route?.estimatedTimeMinutes} min
            </span>
            <span>{bus.route?.distanceKm} km</span>
            <span>Fare: ৳{bus.fare}</span>
          </div>

          <h2 className="font-bold mt-8 mb-3">Complete Station List</h2>
          <ol className="space-y-1">
            {stations.map((s, idx) => {
              const isCurrent = s.station._id === activeStationId;
              const isPrev = idx === activeIndex - 1;
              const isNext = idx === activeIndex + 1;
              return (
                <li key={s.station._id}>
                  <button
                    onClick={() => setActiveStationId(s.station._id)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-left transition ${
                      isCurrent
                        ? "bg-primary-600 text-white shadow-card"
                        : "hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                  >
                    <FiMapPin className="shrink-0" />
                    <span className="flex-1 font-medium">{s.station.name}</span>
                    {isCurrent && <span className="text-xs">Current</span>}
                    {isPrev && <span className="text-xs opacity-70">Previous</span>}
                    {isNext && <span className="text-xs opacity-70">Next</span>}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Right: map */}
        <div className="h-[420px] lg:h-auto rounded-xl2 overflow-hidden shadow-card">
          <RouteMap stations={stations} currentStationId={activeStationId} />
        </div>
      </div>
    </div>
  );
};

export default BusDetails;
