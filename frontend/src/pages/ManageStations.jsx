import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FiPlus, FiEdit2, FiTrash2, FiX } from "react-icons/fi";
import {
  fetchStations,
  createStation,
  updateStation,
  deleteStation,
} from "../services/stationService.js";

const emptyForm = { name: "", area: "", lat: "", lng: "", description: "" };

const ManageStations = () => {
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // station being edited, or null
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: emptyForm,
  });

  const load = () => {
    setLoading(true);
    fetchStations().then(setStations).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openCreate = () => {
    setEditing(null);
    reset(emptyForm);
    setShowForm(true);
  };

  const openEdit = (station) => {
    setEditing(station);
    reset({
      name: station.name,
      area: station.area || "",
      lat: station.location.lat,
      lng: station.location.lng,
      description: station.description || "",
    });
    setShowForm(true);
  };

  const onSubmit = async (values) => {
    setError("");
    const payload = {
      name: values.name,
      area: values.area,
      description: values.description,
      location: { lat: Number(values.lat), lng: Number(values.lng) },
    };
    try {
      if (editing) {
        await updateStation(editing._id, payload);
      } else {
        await createStation(payload);
      }
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this station? This cannot be undone.")) return;
    await deleteStation(id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-extrabold">Manage Stations</h1>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-4 py-2.5 rounded-xl transition"
        >
          <FiPlus /> New Station
        </button>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl2 shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800 text-left text-gray-500">
            <tr>
              <th className="px-5 py-3">Name</th>
              <th className="px-5 py-3">Area</th>
              <th className="px-5 py-3">Coordinates</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan={4} className="px-5 py-6 text-center text-gray-400">Loading...</td></tr>
            )}
            {!loading && stations.map((s) => (
              <tr key={s._id} className="border-t border-gray-100 dark:border-gray-800">
                <td className="px-5 py-3 font-medium">{s.name}</td>
                <td className="px-5 py-3 text-gray-500">{s.area || "—"}</td>
                <td className="px-5 py-3 text-gray-500">
                  {s.location.lat.toFixed(4)}, {s.location.lng.toFixed(4)}
                </td>
                <td className="px-5 py-3 text-right">
                  <button onClick={() => openEdit(s)} className="p-2 hover:text-primary-600">
                    <FiEdit2 />
                  </button>
                  <button onClick={() => handleDelete(s._id)} className="p-2 hover:text-red-500">
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
            {!loading && stations.length === 0 && (
              <tr><td colSpan={4} className="px-5 py-6 text-center text-gray-400">No stations yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-900 rounded-xl2 shadow-cardHover w-full max-w-md p-6 relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
            >
              <FiX />
            </button>
            <h2 className="font-bold text-lg mb-4">
              {editing ? "Edit Station" : "New Station"}
            </h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
              <input
                {...register("name", { required: "Name is required" })}
                placeholder="Station name"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-primary-500"
              />
              {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}

              <input
                {...register("area")}
                placeholder="Area (e.g. Mirpur)"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-primary-500"
              />

              <div className="flex gap-3">
                <input
                  {...register("lat", { required: "Latitude required" })}
                  placeholder="Latitude"
                  className="w-1/2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                />
                <input
                  {...register("lng", { required: "Longitude required" })}
                  placeholder="Longitude"
                  className="w-1/2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <textarea
                {...register("description")}
                placeholder="Description (optional)"
                rows={2}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-primary-500"
              />

              {error && <p className="text-xs text-red-500">{error}</p>}

              <button
                type="submit"
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 rounded-xl transition"
              >
                {editing ? "Save Changes" : "Create Station"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageStations;
