import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../helpers/axios_instance";

export const _EXPATRIATES_REQUESTS = createAsyncThunk(
  "EXPATRIATES_REQUESTS",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/expatriate-requests");
      return res?.data?.data;
    } catch (error) {
      const err = error?.response
        ? error?.response?.data
        : error?.message || "An error occurred.";
      return rejectWithValue(err);
    }
  },
);

export const _UPDATE_EXPATRIATE_STATUS = createAsyncThunk(
  "UPDATE_EXPATRIATE_STATUS",
  async ({ request_id, status }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/expatriate/${request_id}/status`, { status });
      return res?.data?.data;
    } catch (error) {
      const err = error?.response
        ? error?.response?.data
        : error?.message || "An error occurred.";
      return rejectWithValue(err);
    }
  },
);



