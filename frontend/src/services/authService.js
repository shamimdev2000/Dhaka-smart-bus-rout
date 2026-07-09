import api from "./api.js";

export const login = async (email, password) => {
  const { data } = await api.post("/auth/login", { email, password });
  return data.data;
};

export const getProfile = async () => {
  const { data } = await api.get("/auth/me");
  return data.data;
};
