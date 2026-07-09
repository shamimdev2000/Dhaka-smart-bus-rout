import { useEffect, useState } from "react";
import { FiTruck, FiMap, FiMapPin } from "react-icons/fi";
import { fetchBuses } from "../services/busService.js";
import { fetchRoutes } from "../services/routeService.js";
import { fetchStations } from "../services/stationService.js";

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white dark:bg-gray-900 rounded-xl2 shadow-card p-6 flex items-center gap-4">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${color}`}>
      <Icon className="w-5 h-5" />
    </div>
    <div>
      <p className="text-2xl font-extrabold">{value}</p>
      <p className="text-sm text-gray-400">{label}</p>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState({ buses: 0, routes: 0, stations: 0 });

  useEffect(() => {
    Promise.all([
      fetchBuses({ limit: 1 }),
      fetchRoutes(),
      fetchStations(),
    ]).then(([busRes, routes, stations]) => {
      setStats({
        buses: busRes.total ?? busRes.data.length,
        routes: routes.length,
        stations: stations.length,
      });
    });
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-extrabold mb-6">Dashboard Overview</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <StatCard icon={FiTruck} label="Total Buses" value={stats.buses} color="bg-primary-600" />
        <StatCard icon={FiMap} label="Total Routes" value={stats.routes} color="bg-emerald-500" />
        <StatCard icon={FiMapPin} label="Total Stations" value={stats.stations} color="bg-amber-500" />
      </div>

      <div className="mt-8 bg-white dark:bg-gray-900 rounded-xl2 shadow-card p-6 text-sm text-gray-500 dark:text-gray-400">
        Use the sidebar to manage buses, routes, and stations. All changes are
        reflected immediately on the public search page.
      </div>
    </div>
  );
};

export default AdminDashboard;
