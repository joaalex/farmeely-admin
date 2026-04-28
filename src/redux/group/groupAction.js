import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../helpers/axios_instance";

export const _GET_FARMEELY_GROUPS = createAsyncThunk(
  "GET_FARMEELY_GROUPS",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/farmeely");
      return res?.data?.data;
    } catch (error) {
      const err = error?.response
        ? error?.response?.data
        : error?.message || "An error occurred.";
      return rejectWithValue(err);
    }
  },
);

export const _GET_FARMEELY_GROUPS_ENUM = createAsyncThunk(
  "GET_FARMEELY_GROUPS_ENUM",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/enums/farmeely-status");
      return res?.data;
    } catch (error) {
      const err = error?.response
        ? error?.response?.data
        : error?.message || "An error occurred.";
      return rejectWithValue(err);
    }
  },
);

export const _UPDATE_FARMEELY_GROUP_STATUS = createAsyncThunk(
  "UPDATE_FARMEELY_GROUP_STATUS",
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/farmeely/${id}/status`, { status });
      return res?.data;
    } catch (error) {
      const err = error?.response
        ? error?.response?.data
        : error?.message || "An error occurred.";
      return rejectWithValue(err);
    }
  },
);
export const _CREATE_FARMEELY_GROUP = createAsyncThunk(
  "CREATE_FARMEELY_GROUP",
  async ({ product_id, city, expected_date  }, { rejectWithValue }) => {
    try {
      const res = await api.post(`/create-farmeely`, { product_id, city, expected_date });
      return res?.data;
    } catch (error) {
      const err = error?.response
        ? error?.response?.data
        : error?.message || "An error occurred.";
      return rejectWithValue(err);
    }
  },
);

export const _GET_FARMEELY_GROUP_DETAILS = createAsyncThunk(
  "FARMEELY_GROUP_DETAILS",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.get(`/farmeely/${id}`);
      return res?.data?.data;
    } catch (error) {
      const err = error?.response
        ? error?.response?.data
        : error?.message || "An error occurred.";
      return rejectWithValue(err);
    }
  },
);
