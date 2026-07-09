import api from "./api.js";

export const fetchRoutes = async () => {
  const { data } = await api.get("/routes");
  return data.data;
};

export const fetchRoute = async (id) => {
  const { data } = await api.get(`/routes/${id}`);
  return data.data;
};

export const createRoute = async (payload) => {
  const { data } = await api.post("/routes", payload);
  return data.data;
};

export const updateRoute = async (id, payload) => {
  const { data } = await api.put(`/routes/${id}`, payload);
  return data.data;
};

export const deleteRoute = async (id) => {
  const { data } = await api.delete(`/routes/${id}`);
  return data;
};
