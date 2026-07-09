import api from "./api.js";

export const searchBuses = async (from, to) => {
  const { data } = await api.get("/search", { params: { from, to } });
  return data;
};

export const getStationSuggestions = async (q) => {
  const { data } = await api.get("/search/suggestions", { params: { q } });
  return data.data;
};

export const getRecentSearches = async (sessionId) => {
  const { data } = await api.get("/search/recent", { params: { sessionId } });
  return data.data;
};
