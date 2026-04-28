import Customers from "../pages/customers";
import Dashboard from "../pages/dashboard";
import Expatriates from "../pages/expatriates";
import Groups from "../pages/groups";
import Login from "../pages/login";
import Orders from "../pages/Orders";
import Products from "../pages/products";
import {
  customersPathName,
  dashboardPathName,
  expatriatesPathName,
  groupsPathName,
  loginPathName,
  ordersPathName,
  productsPathName
} from "./pathName";

export const pageRoutes = [
  {
    path: dashboardPathName,
    element: Dashboard,
    layout: true,
  },
  {
    path: loginPathName,
    element: Login,
    layout: false,
  },
  {
    path: customersPathName,
    element: Customers,
    layout: true,
  },
  {
    path: expatriatesPathName,
    element: Expatriates,
    layout: true,
  },
  {
    path: expatriatesPathName,
    element: Expatriates,
    layout: true,
  },
  {
    path: ordersPathName,
    element: Orders,
    layout: true,
  },
  {
    path: groupsPathName,
    element: Groups,
    layout: true,
  },
  {
    path: productsPathName,
    element: Products,
    layout: true,
  },
];
