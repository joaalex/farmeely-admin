import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../helpers/axios_instance";

export const _DASHBOARD = createAsyncThunk(
  "DASHBOARD",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/dashboard");
      return res?.data?.data;
    } catch (error) {
      const err = error?.response
        ? error?.response?.data
        : error?.message || "An error occurred.";
      return rejectWithValue(err);
    }
  },
);
