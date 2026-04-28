import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../helpers/axios_instance";

export const _UPDATE_ORDER_STATUS = createAsyncThunk(
  "UPDATE_ORDER_STATUS",
  async ({ order_id, status }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/orders/${order_id}/status`, { status });
      return res?.data?.data;
    } catch (error) {
      const err = error?.response
        ? error?.response?.data
        : error?.message || "An error occurred.";
      return rejectWithValue(err);
    }
  },
);
