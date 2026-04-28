import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../helpers/axios_instance";

export const _LOGIN = createAsyncThunk(
  "LOGIN",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await api.post("/login", { email, password });

      const token = res?.data?.token;
      token && sessionStorage.setItem("adminToken", token);

      return res.data;
    } catch (error) {
        // console.log("error", error)  
      const err = error?.response
        ? error?.response?.data
        : error?.message || "An error occurred";
      return rejectWithValue(err);
    }
  },
);
