import { createSlice } from "@reduxjs/toolkit";
import { _CREATE_PRODUCT, _PRODUCTS } from "./productAction";

const initialState = {
  productData: null,
  allProducts: null,
  singleProduct: null,
  loading: null,
  error: null,
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(_PRODUCTS.fulfilled, (state, { payload }) => {
        state.allProducts = payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(_PRODUCTS.pending, (state) => {
        state.loading = true;
      })
      .addCase(_PRODUCTS.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      })
      .addCase(_CREATE_PRODUCT.fulfilled, (state, { payload }) => {
        state.productData = payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(_CREATE_PRODUCT.pending, (state) => {
        state.loading = true;
      })
      .addCase(_CREATE_PRODUCT.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      });
  },
});

const { actions, reducer } = productSlice;

export const {} = actions;
export default reducer;
