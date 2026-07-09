import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiClock, FiMapPin, FiArrowRight } from "react-icons/fi";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=60";

const BusCard = ({ bus }) => {
  const stations = bus.route?.stations?.slice().sort((a, b) => a.order - b.order) || [];
  const start = stations[0]?.station?.name;
  const end = stations[stations.length - 1]?.station?.name;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="bg-white dark:bg-gray-900 rounded-xl2 shadow-card hover:shadow-cardHover overflow-hidden flex flex-col"
    >
      <div className="h-40 w-full overflow-hidden">
        <img
          src={bus.image?.url || FALLBACK_IMAGE}
          alt={bus.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-lg leading-tight">{bus.name}</h3>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary-50 dark:bg-gray-800 text-primary-600 whitespace-nowrap">
            {bus.busType}
          </span>
        </div>

        <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
          <FiMapPin className="shrink-0" />
          <span className="truncate">{start}</span>
          <FiArrowRight className="shrink-0" />
          <span className="truncate">{end}</span>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <span>{bus.route?.distanceKm ? `${bus.route.distanceKm} km` : "—"}</span>
          <span className="flex items-center gap-1">
            <FiClock /> {bus.route?.estimatedTimeMinutes || "—"} min
          </span>
        </div>

        <Link
          to={`/bus/${bus._id}`}
          className="mt-auto text-center bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold text-sm py-2.5 rounded-xl hover:opacity-90 transition"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
};

export default BusCard;
