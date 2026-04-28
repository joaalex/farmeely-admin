import { createSlice } from "@reduxjs/toolkit";
import { _UPDATE_ORDER_STATUS } from "./orderAction";

const initialState = {
  updateOrderStatus: null,
  loading: null,
  error: null,
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(_UPDATE_ORDER_STATUS.fulfilled, (state, { payload }) => {
        state.updateOrderStatus = payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(_UPDATE_ORDER_STATUS.pending, (state) => {
        state.loading = true;
      })
      .addCase(_UPDATE_ORDER_STATUS.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      });
  },
});

const { actions, reducer } = orderSlice;

export const {} = actions;
export default reducer;
