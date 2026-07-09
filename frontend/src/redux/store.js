import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice.js";
import busReducer from "./slices/busSlice.js";
import uiReducer from "./slices/uiSlice.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    bus: busReducer,
    ui: uiReducer,
  },
});
