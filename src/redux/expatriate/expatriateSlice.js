import { createSlice } from "@reduxjs/toolkit";
import { _EXPATRIATES_REQUESTS } from "./expatriateAction";

const initialState = {
  expartriateData: null,
  expatriateId: null,
  loading: null,
  error: null,
};

const expatriateSlice = createSlice({
  name: "expartriate",
  initialState,
  reducer: {
    setExpatriateId: (state, { payload }) => {
      state.expatriateId = payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(_EXPATRIATES_REQUESTS.fulfilled, (state, { payload }) => {
        state.expartriateData = payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(_EXPATRIATES_REQUESTS.pending, (state) => {
        state.loading = true;
      })
      .addCase(_EXPATRIATES_REQUESTS.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      });
  },
});

const { actions, reducer } = expatriateSlice;

export const { setExpatriateId } = actions;
export default reducer;
