import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../helpers/axios_instance";

export const _CUSTOMERS = createAsyncThunk(
  "CUSTOMERS",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/users");
      return res?.data?.data;
    } catch (error) {
      const err = error?.response
        ? error?.response?.data
        : error?.message || "An error occurred.";
      return rejectWithValue(err);
    }
  },
);

export const _SINGLE_CUSTOMER = createAsyncThunk(
  "SINGLE_CUSTOMER",
  async (user_id, { rejectWithValue }) => {
    try {
      const res = await api.get(`/users/${user_id}`);
      return res?.data?.data;
    } catch (error) {
      const err = error?.response
        ? error?.response?.data
        : error?.message || "An error occurred.";
      return rejectWithValue(err);
    }
  },
);

export const _UPDATE_CUSTOMER_STATUS = createAsyncThunk(
  "UPDATE_CUSTOMER_STATUS",
  async ({ user_id, isOtpVerified }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/users/${user_id}`, { isOtpVerified });
      console.log("res1", res);
      return res?.data;
    } catch (error) {
      const err = error?.response
        ? error?.response?.data
        : error?.message || "An error occurred.";
      return rejectWithValue(err);
    }
  },
);




// https://farmeely-api.onrender.com/api/v1/admin/admin/enums/otp-verified