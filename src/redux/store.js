import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth/authSlice";
import dashboardReducer from "./dashboard/dashboardSlice";
import groupReducer from "./group/groupSlice";
import customerReducer from "./customer/customerSlice";
import expatriateReducer from "./expatriate/expatriateSlice";
import productReducer from "./product/productSlice";
import orderReducer from "./order/orderSlice";
import notificationReducer from "./notifiication/notificationSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    group: groupReducer,
    customer: customerReducer,
    expatriate: expatriateReducer,
    product: productReducer,
    order: orderReducer,
    notification: notificationReducer,
  },
});

export default store;
