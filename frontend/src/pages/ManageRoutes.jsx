import { useEffect, useState } from "react";
import { FiPlus, FiEdit2, FiTrash2, FiX, FiArrowUp, FiArrowDown } from "react-icons/fi";
import {
  fetchRoutes,
  createRoute,
  updateRoute,
  deleteRoute,
} from "../services/routeService.js";
import { fetchStations } from "../services/stationService.js";

const emptyForm = { name: "", distanceKm: "", estimatedTimeMinutes: "" };

/**
 * Admin CRUD for routes. The key UX here is building an ORDERED list of
 * stations by picking from a dropdown and reordering with up/down arrows —
 * this order is what drives the from<to search logic on the public site.
 */
const ManageRoutes = () => {
  const [routes, setRoutes] = useState([]);
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [selectedStations, setSelectedStations] = useState([]); // ordered array of station objects
  const [pickerValue, setPickerValue] = useState("");
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    Promise.all([fetchRoutes(), fetchStations()])
      .then(([r, s]) => {
        setRoutes(r);
        setStations(s);
      })
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setSelectedStations([]);
    setShowForm(true);
  };

  const openEdit = (route) => {
    setEditing(route);
    setForm({
      name: route.name,
      distanceKm: route.distanceKm,
      estimatedTimeMinutes: route.estimatedTimeMinutes,
    });
    const ordered = route.stations
      .slice()
      .sort((a, b) => a.order - b.order)
      .map((s) => s.station);
    setSelectedStations(ordered);
    setShowForm(true);
  };

  const addStation = () => {
    if (!pickerValue) return;
    const station = stations.find((s) => s._id === pickerValue);
    if (!station || selectedStations.some((s) => s._id === station._id)) return;
    setSelectedStations([...selectedStations, station]);
    setPickerValue("");
  };

  const moveStation = (index, direction) => {
    const newList = [...selectedStations];
    const target = index + direction;
    if (target < 0 || target >= newList.length) return;
    [newList[index], newList[target]] = [newList[target], newList[index]];
    setSelectedStations(newList);
  };

  const removeStation = (index) => {
    setSelectedStations(selectedStations.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (selectedStations.length < 2) {
      setError("A route needs at least 2 stations");
      return;
    }
    const payload = {
      name: form.name,
      distanceKm: Number(form.distanceKm) || 0,
      estimatedTimeMinutes: Number(form.estimatedTimeMinutes) || 0,
      stations: selectedStations.map((s, index) => ({ station: s._id, order: index })),
    };
    try {
      if (editing) {
        await updateRoute(editing._id, payload);
      } else {
        await createRoute(payload);
      }
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this route? Buses using it will break.")) return;
    await deleteRoute(id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-extrabold">Manage Routes</h1>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-4 py-2.5 rounded-xl transition"
        >
          <FiPlus /> New Route
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {loading && <p className="text-gray-400">Loading...</p>}
        {!loading && routes.map((route) => (
          <div key={route._id} className="bg-white dark:bg-gray-900 rounded-xl2 shadow-card p-5">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold">{route.name}</h3>
                <p className="text-xs text-gray-400">
                  {route.distanceKm} km &middot; {route.estimatedTimeMinutes} min
                </p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(route)} className="p-2 hover:text-primary-600">
                  <FiEdit2 />
                </button>
                <button onClick={() => handleDelete(route._id)} className="p-2 hover:text-red-500">
                  <FiTrash2 />
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-3 leading-relaxed">
              {route.stations
                .slice()
                .sort((a, b) => a.order - b.order)
                .map((s) => s.station.name)
                .join(" → ")}
            </p>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white dark:bg-gray-900 rounded-xl2 shadow-cardHover w-full max-w-lg p-6 relative my-8">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
            >
              <FiX />
            </button>
            <h2 className="font-bold text-lg mb-4">{editing ? "Edit Route" : "New Route"}</h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Route name"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-primary-500"
              />

              <div className="flex gap-3">
                <input
                  value={form.distanceKm}
                  onChange={(e) => setForm({ ...form, distanceKm: e.target.value })}
                  placeholder="Distance (km)"
                  className="w-1/2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                />
                <input
                  value={form.estimatedTimeMinutes}
                  onChange={(e) => setForm({ ...form, estimatedTimeMinutes: e.target.value })}
                  placeholder="Est. time (min)"
                  className="w-1/2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-500 mb-1 block">
                  Add stations (in travel order)
                </label>
                <div className="flex gap-2">
                  <select
                    value={pickerValue}
                    onChange={(e) => setPickerValue(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none"
                  >
                    <option value="">Select a station...</option>
                    {stations.map((s) => (
                      <option key={s._id} value={s._id}>{s.name}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={addStation}
                    className="px-4 py-2.5 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold text-sm"
                  >
                    Add
                  </button>
                </div>
              </div>

              {selectedStations.length > 0 && (
                <ul className="space-y-1.5 max-h-52 overflow-y-auto">
                  {selectedStations.map((s, idx) => (
                    <li
                      key={s._id}
                      className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 px-3 py-2 rounded-xl text-sm"
                    >
                      <span className="w-5 text-gray-400">{idx + 1}.</span>
                      <span className="flex-1">{s.name}</span>
                      <button type="button" onClick={() => moveStation(idx, -1)} className="text-gray-400 hover:text-gray-700">
                        <FiArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button type="button" onClick={() => moveStation(idx, 1)} className="text-gray-400 hover:text-gray-700">
                        <FiArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button type="button" onClick={() => removeStation(idx)} className="text-red-400 hover:text-red-600">
                        <FiX className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {error && <p className="text-xs text-red-500">{error}</p>}

              <button
                type="submit"
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 rounded-xl transition"
              >
                {editing ? "Save Changes" : "Create Route"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageRoutes;
