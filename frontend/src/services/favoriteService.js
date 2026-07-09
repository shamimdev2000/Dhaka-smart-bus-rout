import api from "./api.js";

export const fetchFavorites = async (sessionId) => {
  const { data } = await api.get("/favorites", { params: { sessionId } });
  return data.data;
};

export const addFavorite = async (payload) => {
  const { data } = await api.post("/favorites", payload);
  return data.data;
};

export const removeFavorite = async (id) => {
  const { data } = await api.delete(`/favorites/${id}`);
  return data;
};
