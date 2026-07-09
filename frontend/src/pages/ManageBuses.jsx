import { useEffect, useState } from "react";
import { FiPlus, FiEdit2, FiTrash2, FiX } from "react-icons/fi";
import { fetchBuses, createBus, updateBus, deleteBus } from "../services/busService.js";
import { fetchRoutes } from "../services/routeService.js";
import { BUS_TYPES } from "../constants/index.js";

const emptyForm = {
  name: "",
  busNumber: "",
  route: "",
  busType: "Local",
  fare: "",
  start: "06:00",
  end: "22:00",
};

const ManageBuses = () => {
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    Promise.all([fetchBuses({ limit: 100 }), fetchRoutes()])
      .then(([b, r]) => {
        setBuses(b.data);
        setRoutes(r);
      })
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setImageFile(null);
    setShowForm(true);
  };

  const openEdit = (bus) => {
    setEditing(bus);
    setForm({
      name: bus.name,
      busNumber: bus.busNumber || "",
      route: bus.route?._id || "",
      busType: bus.busType,
      fare: bus.fare,
      start: bus.operatingHours?.start || "06:00",
      end: bus.operatingHours?.end || "22:00",
    });
    setImageFile(null);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("busNumber", form.busNumber);
    fd.append("route", form.route);
    fd.append("busType", form.busType);
    fd.append("fare", form.fare);
    fd.append("operatingHours", JSON.stringify({ start: form.start, end: form.end }));
    if (imageFile) fd.append("image", imageFile);

    try {
      if (editing) {
        await updateBus(editing._id, fd);
      } else {
        await createBus(fd);
      }
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this bus?")) return;
    await deleteBus(id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-extrabold">Manage Buses</h1>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-4 py-2.5 rounded-xl transition"
        >
          <FiPlus /> New Bus
        </button>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl2 shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800 text-left text-gray-500">
            <tr>
              <th className="px-5 py-3">Bus</th>
              <th className="px-5 py-3">Route</th>
              <th className="px-5 py-3">Type</th>
              <th className="px-5 py-3">Fare</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan={5} className="px-5 py-6 text-center text-gray-400">Loading...</td></tr>
            )}
            {!loading && buses.map((bus) => (
              <tr key={bus._id} className="border-t border-gray-100 dark:border-gray-800">
                <td className="px-5 py-3 font-medium">{bus.name}</td>
                <td className="px-5 py-3 text-gray-500">{bus.route?.name || "—"}</td>
                <td className="px-5 py-3 text-gray-500">{bus.busType}</td>
                <td className="px-5 py-3 text-gray-500">৳{bus.fare}</td>
                <td className="px-5 py-3 text-right">
                  <button onClick={() => openEdit(bus)} className="p-2 hover:text-primary-600">
                    <FiEdit2 />
                  </button>
                  <button onClick={() => handleDelete(bus._id)} className="p-2 hover:text-red-500">
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
            {!loading && buses.length === 0 && (
              <tr><td colSpan={5} className="px-5 py-6 text-center text-gray-400">No buses yet.</td></tr>
            )}
          </tbody>
        </table>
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
            <h2 className="font-bold text-lg mb-4">{editing ? "Edit Bus" : "New Bus"}</h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Bus name"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-primary-500"
              />
              <input
                value={form.busNumber}
                onChange={(e) => setForm({ ...form, busNumber: e.target.value })}
                placeholder="Bus number (e.g. DHK-1234)"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-primary-500"
              />

              <select
                value={form.route}
                onChange={(e) => setForm({ ...form, route: e.target.value })}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none"
              >
                <option value="">Select a route...</option>
                {routes.map((r) => (
                  <option key={r._id} value={r._id}>{r.name}</option>
                ))}
              </select>

              <div className="flex gap-3">
                <select
                  value={form.busType}
                  onChange={(e) => setForm({ ...form, busType: e.target.value })}
                  className="w-1/2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none"
                >
                  {BUS_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                <input
                  value={form.fare}
                  onChange={(e) => setForm({ ...form, fare: e.target.value })}
                  placeholder="Fare (৳)"
                  className="w-1/2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div className="flex gap-3">
                <input
                  type="time"
                  value={form.start}
                  onChange={(e) => setForm({ ...form, start: e.target.value })}
                  className="w-1/2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none"
                />
                <input
                  type="time"
                  value={form.end}
                  onChange={(e) => setForm({ ...form, end: e.target.value })}
                  className="w-1/2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-500 mb-1 block">
                  Bus image {editing && "(leave empty to keep current)"}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files[0])}
                  className="w-full text-sm"
                />
              </div>

              {error && <p className="text-xs text-red-500">{error}</p>}

              <button
                type="submit"
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 rounded-xl transition"
              >
                {editing ? "Save Changes" : "Create Bus"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageBuses;
