import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../helpers/axios_instance";

export const _PRODUCTS = createAsyncThunk(
  "PRODUCTS",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/products");
      return res?.data?.data;
    } catch (error) {
      const err = error?.response
        ? error?.response?.data
        : error?.message || "An error occurred.";
      return rejectWithValue(err);
    }
  },
);

export const _CREATE_PRODUCT = createAsyncThunk(
  "CREATE_PRODUCT",
  async (productData, { rejectWithValue }) => {
    try {
      const res = await api.post("/products", productData);
      return res?.data?.data;
    } catch (error) {
      const err = error?.response
        ? error?.response?.data
        : error?.message || "An error occurred.";
      return rejectWithValue(err);
    }
  },
);
