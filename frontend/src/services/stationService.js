import api from "./api.js";

export const fetchStations = async (search = "") => {
  const { data } = await api.get("/stations", { params: { search } });
  return data.data;
};

export const createStation = async (payload) => {
  const { data } = await api.post("/stations", payload);
  return data.data;
};

export const updateStation = async (id, payload) => {
  const { data } = await api.put(`/stations/${id}`, payload);
  return data.data;
};

export const deleteStation = async (id) => {
  const { data } = await api.delete(`/stations/${id}`);
  return data;
};
