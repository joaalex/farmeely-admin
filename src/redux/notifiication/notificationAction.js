import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../helpers/axios_instance";

export const _SEND_NOTIFICATION = createAsyncThunk(
  "SEND_NOTIFICATION",
  async ({ title, body }, { rejectWithValue }) => {
    try {
      const res = await api.post("/send-notification-to-user", { title, body });
      return res?.data;
    } catch (error) {
      const err = error?.response
        ? error?.response?.data
        : error?.message || "An error occurred.";
      return rejectWithValue(err);
    }
  },
);
