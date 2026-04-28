import { createSlice } from "@reduxjs/toolkit";
import { _SEND_NOTIFICATION } from "./notificationAction";

const initialState = {
  sendNotificationData: null,
  loading: null,
  error: null,
};

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(_SEND_NOTIFICATION.fulfilled, (state, { payload }) => {
        state.sendNotificationData = payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(_SEND_NOTIFICATION.pending, (state) => {
        state.loading = true;
      })
      .addCase(_SEND_NOTIFICATION.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      });
  },
});

const { actions, reducer } = notificationSlice;

export const {} = actions;
export default reducer;
