import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  searchResults: [],
  lastSearch: null, // { fromId, fromName, toId, toName }
  loading: false,
  error: null,
};

const busSlice = createSlice({
  name: "bus",
  initialState,
  reducers: {
    searchStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    searchSuccess: (state, action) => {
      state.loading = false;
      state.searchResults = action.payload.data;
      state.lastSearch = action.payload.lastSearch;
    },
    searchFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearSearch: (state) => {
      state.searchResults = [];
      state.lastSearch = null;
      state.error = null;
    },
  },
});

export const { searchStart, searchSuccess, searchFailure, clearSearch } =
  busSlice.actions;
export default busSlice.reducer;
