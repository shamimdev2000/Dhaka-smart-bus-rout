import api from "./api.js";

export const fetchBuses = async (params = {}) => {
  const { data } = await api.get("/buses", { params });
  return data;
};

export const fetchBus = async (id) => {
  const { data } = await api.get(`/buses/${id}`);
  return data.data;
};

export const createBus = async (formData) => {
  const { data } = await api.post("/buses", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data.data;
};

export const updateBus = async (id, formData) => {
  const { data } = await api.put(`/buses/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data.data;
};

export const deleteBus = async (id) => {
  const { data } = await api.delete(`/buses/${id}`);
  return data;
};
