import { createSlice } from "@reduxjs/toolkit";
import { _LOGIN } from "./authAction";

const initialState = {
  login: null,
  loading: null,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(_LOGIN.fulfilled, (state, {payload}) => {
        state.login = payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(_LOGIN.pending, (state) => {
        state.loading = true;
      })
      .addCase(_LOGIN.rejected, (state, {payload}) => {
        state.loading = false;
        state.error = payload;
      });
  },
});

export const {} = authSlice.actions;

export default authSlice.reducer;
