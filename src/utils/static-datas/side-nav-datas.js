import { dashbordIcon, ecardIcon, transactionIcon } from "../../assets/icons";
import {
  customersPathName,
  dashboardPathName,
  expatriatesPathName,
  groupsPathName,
  // ordersPathName,
  productsPathName,
} from "../../routers/pathName";

export const sideNavDatas = [
  {
    name: "Dashboard",
    icon: dashbordIcon,
    url: dashboardPathName,
    end: true,
  },
  {
    name: "Customers",
    icon: ecardIcon,
    url: customersPathName,
  },
  {
    name: "Expatriates",
    icon: transactionIcon,
    url: expatriatesPathName,
  },
  // {
  //   name: "Orders",
  //   icon: transactionIcon,
  //   url: ordersPathName,
  // },
  {
    name: "Groups",
    icon: transactionIcon,
    url: groupsPathName,
  },
  {
    name: "Products",
    icon: transactionIcon,
    url: productsPathName,
  },
];
