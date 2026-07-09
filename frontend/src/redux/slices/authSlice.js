import { createSlice } from "@reduxjs/toolkit";
import { AUTH_TOKEN_KEY, AUTH_ADMIN_KEY } from "../../constants/index.js";

const storedAdmin = localStorage.getItem(AUTH_ADMIN_KEY);

const initialState = {
  admin: storedAdmin ? JSON.parse(storedAdmin) : null,
  token: localStorage.getItem(AUTH_TOKEN_KEY) || null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { token, ...admin } = action.payload;
      state.admin = admin;
      state.token = token;
      localStorage.setItem(AUTH_TOKEN_KEY, token);
      localStorage.setItem(AUTH_ADMIN_KEY, JSON.stringify(admin));
    },
    logout: (state) => {
      state.admin = null;
      state.token = null;
      localStorage.removeItem(AUTH_TOKEN_KEY);
      localStorage.removeItem(AUTH_ADMIN_KEY);
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
