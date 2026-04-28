import { createSlice } from "@reduxjs/toolkit";
import { _DASHBOARD } from "./dashboardAction";

const initialState = {
  dashboardData: null,
  loading: null,
  error: null,
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(_DASHBOARD.fulfilled, (state, { payload }) => {
        state.dashboardData = payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(_DASHBOARD.pending, (state) => {
        state.loading = true;
      })
      .addCase(_DASHBOARD.rejected, (state, { payload }) => {
          state.loading = false;
          state.error = payload;
      });
  },
});

const { actions, reducer } = dashboardSlice;

export const {} = actions;
export default reducer;
