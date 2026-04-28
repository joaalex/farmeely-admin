import { createSlice } from "@reduxjs/toolkit";
import {
  _CUSTOMERS,
  _SINGLE_CUSTOMER,
  _UPDATE_CUSTOMER_STATUS,
} from "./customerAction";

const initialState = {
  allCustomers: null,
  customerId: null,
  singleCustomer: null,
  singleLoading: null,
  updateCustomerStatus: null,
  updateLoading: null,
  loading: null,
  error: null,
};

const customerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {
    setCustomerId: (state, { payload }) => {
      state.customerId = payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(_CUSTOMERS.fulfilled, (state, { payload }) => {
        state.allCustomers = payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(_CUSTOMERS.pending, (state) => {
        state.loading = true;
      })
      .addCase(_CUSTOMERS.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      })
      .addCase(_SINGLE_CUSTOMER.fulfilled, (state, { payload }) => {
        state.singleCustomer = payload;
        state.singleLoading = false;
        state.error = null;
      })
      .addCase(_SINGLE_CUSTOMER.pending, (state) => {
        state.singleLoading = true;
      })
      .addCase(_SINGLE_CUSTOMER.rejected, (state, { payload }) => {
        state.singleLoading = false;
        state.error = payload;
      })
      .addCase(_UPDATE_CUSTOMER_STATUS.fulfilled, (state, { payload }) => {
        state.updateCustomerStatus = payload;
        state.updateLoading = false;
        state.error = null;
      })
      .addCase(_UPDATE_CUSTOMER_STATUS.pending, (state) => {
        state.updateLoading = true;
      })
      .addCase(_UPDATE_CUSTOMER_STATUS.rejected, (state, { payload }) => {
        state.updateLoading = false;
        state.error = payload;
      });
  },
});

export const { setCustomerId } = customerSlice.actions;

export default customerSlice.reducer;
