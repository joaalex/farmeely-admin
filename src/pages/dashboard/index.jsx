import { useEffect, useState } from "react";
import Layout from "../../components/layout";
// import { customerTableHead } from "../../utils/static-datas/cuatomer-table-head";
// import customerTableData from "../../utils/static-datas/customer-table-data";
import DashboardCard from "./components/dashboard_card";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginPathName } from "../../routers/pathName";
import { toastify } from "../../utils/toastify/toastify";
import { _DASHBOARD } from "../../redux/dashboard/dashboardAction";
import DashboardCards from "./components/dashboard_card";
import CustomerTable from "../customers/components/customer-table";
import FormButton from "../../components/form-button";
import Spinner from "../../components/spinner/spinner";
import SelectInput from "../../components/select-input/input";
import SendNotificationModal from "../../components/send-notification-modal";

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { dashboardData, loading } = useSelector((state) => state.dashboard);

  console.log("dashboard", dashboardData?.recent_users);

  useEffect(() => {
    (async () => {
      try {
        const res = await dispatch(_DASHBOARD()).unwrap();
        console.log("res", res);
      } catch (err) {
        console.log("err", err);
        if (
          err?.error?.status == "401" ||
          err?.message == "Unauthorized Access - Invalid or expired token"
        ) {
          navigate(loginPathName);
        }
        toastify("error", err.message);
      }
    })();
  }, []);

  const [openSendNotificationModal, setOpenSendNotificationModal] =
    useState(false);

  const [openCustomerModal, setOpenCustomerModal] = useState(false);

  const handleToggleSendNotificationModal = () => {
    setOpenSendNotificationModal((prev) => !prev);
  };

  const handleToggleCustomerModal = () => {
    setOpenCustomerModal((prev) => !prev);
  };

  return (
    <>
      {openSendNotificationModal ? (
        <SendNotificationModal
          toggleModal={handleToggleSendNotificationModal}
          sendNotificationFunc={() => {}}
        />
      ) : null}
      <div className="max-w-[80vw] mx-auto h-screen overflow-y-auto no-scrollbar  px-[2rem] py-[2rem]">
        <div className="flex items-center justify-between">
          <h1 className="text-[2rem] font-[700]">Dashboard</h1>

          <FormButton
            bntText={"Send Notification"}
            btnClassName={"px-[1rem] rounded rounded-[10px]"}
            btnTxtClassName={"!text-[12px]"}
            onClick={handleToggleSendNotificationModal}
          />
        </div>

        <DashboardCards dashboardData={dashboardData} loading={loading} />

        <CustomerTable title_val={"Recent Customers"}>
          {loading ? (
            <div className="w-full flex justify-center mx-auto mt-4">
              <Spinner />
            </div>
          ) : dashboardData?.recent_users?.length < 1 ? (
            <div className="text-center mt-[1rem] text-[12px]">
              No Record Found
            </div>
          ) : (
            <div className="overflow-y-auto no-scrollbar max-h-[65vh]">
              {dashboardData?.recent_users?.map((eachData, i) => {
                return (
                  <div className="px-[2rem] py-[1rem] my-[1rem] flex w-full  mx-auto justify-between  items-center bg-[#f8fffb] text-[12px] leading-[16px] font-[500] text-[#000] rounded-[8px] overflow-y-auto no-scrollbar">
                    <h1 key={i} className="basis-[10%] text-center">
                      {i + 1}
                    </h1>
                    <h1
                      className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis   text-center"
                      // onClick={handleToggleCustomerModal}
                    >
                      {eachData?.fullname?.toUpperCase() || "--"}
                    </h1>
                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                      {eachData?.email || "--"}
                    </h1>
                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                      {eachData?.phone_number || "--"}
                      --
                    </h1>
                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                      {eachData?.address?.address || "--"}
                    </h1>

                    <h1 className="basis-[10%] text-ellipsis overflow-x-auto no-scrollbar text-center">
                      {/* {eachData?.registrationDate || "--"} */}
                      --
                    </h1>

                    <button
                      className={`basis-[10%] 
                      ${
                        eachData?.isOtpVerified == true
                          ? "bg-green-400"
                          : "bg-red-600"
                      } text-center cursor-not-allowed  text-white py-[.5rem] rounded rounde-[20px] `}
                      // onClick={handleToggleVerification}
                      // onClick={()=>
                      //   console.log("updateCustomerData", updateCustomerData)}
                      // onMouseEnter={() => {
                      //   setUpdateCustomerData({
                      //     ...updateCustomerData,
                      //     user_id: eachData?.customer_id,
                      //   });
                      // }}
                    >
                      {(eachData?.isOtpVerified == true
                        ? "Verified"
                        : "Not verified") || "--"}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </CustomerTable>
      </div>
    </>
  );
};

export default Dashboard;

{
  /* <div className="overflow-y-auto no-scrollbar max-h-[60vh] ">
                      {customerTableData?.map((eachData, i) => {
                        return (
                          <div className="px-[2rem] py-[1rem] my-[1rem] flex w-full  mx-auto justify-between  items-center bg-[#f8fffb] text-[12px] leading-[16px] font-[500] text-[#000] rounded-[8px] overflow-y-auto no-scrollbar">
                            <h1 key={i} className="basis-[10%] text-center">
                              {eachData?.id}
                            </h1>
                            <h1 className="basis-[10%] text-ellipsis text-center">
                              {eachData?.name || "--"}
                            </h1>
                            <h1 className="basis-[10%] text-ellipsis text-center">
                              {eachData.email || "--"}
                            </h1>
                            <h1 className="basis-[10%] text-ellipsis text-center">
                              {eachData?.phone || "--"}
                            </h1>
                            <h1 className="basis-[10%] text-ellipsis text-center">
                              {eachData?.address || "--"}
                            </h1>
                            <h1 className="basis-[10%] text-ellipsis text-center">
                              {eachData?.registrationDate || "--"}
                            </h1>
                            <h1
                              className={`${eachData?.status == "active" ? "bg-green-400" : eachData?.status == "inactive" ? "bg-red-600" : "bg-orange-400"}  basis-[10%] text-center text-[1rem] text-white rounded rounded-[1rem] py-[.5rem]`}
                            >
                              {eachData?.status || "--"}
                            </h1>
                            <button className="basis-[10%] text-center cursor-pointer font-extrabold">
                              {" "}
                              . . .{" "}
                            </button>
                          </div>
                        );
                      })}
                    </div> */
}

//    <div className="mt-[2rem] bg-[#fff] w-full mx-auto px-[2rem] py-[2rem] rounded-[10px] shadow-lg">
//   <h1 className="font-bold"> Recent Customers</h1>
//   <div className="mt-[1.5rem] px-[2rem] py-[1rem] bg-[#f5f7fa] rounded rounded-[10px]">
//     <div className="bg-[#f8fffb] px-[2rem] py-[1.5rem] flex w-full] mx-auto justify-between  my-[1rem] text-[12px] leading-[16px] font-[500] text-[#777] rounded-[8px] ">
//       {customerTableHead?.map((headData) => {
//         return (
//           <h1
//             key={headData?.id}
//             className="basis-[10%] font-[700] text-center"
//           >
//             {headData?.name}
//           </h1>
//         );
//       })}
//     </div>

//   </div>
// </div>

// <CustomerTable title_val={"Recent Customers"}>
//           <div className="overflow-y-auto no-scrollbar max-h-[40vh]">
//             {dashboardData?.recent_users?.map((eachData, i) => {
//               return (
//                 <div className="px-[2rem] py-[1rem] my-[1rem] flex w-full  mx-auto justify-between  items-center bg-[#f8fffb] text-[12px] leading-[16px] font-[500] text-[#000] rounded-[8px] overflow-y-auto no-scrollbar">
//                   <h1 key={i} className="basis-[10%] text-center">
//                     {i + 1}
//                   </h1>
//                   <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
//                     {eachData?.fullname || "--"}
//                   </h1>
//                   <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
//                     {eachData.email || "--"}
//                   </h1>
//                   <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
//                     {/* {eachData?.phone || "--"} */}
//                     --
//                   </h1>
//                   <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
//                     {/* {eachData?.address || "--"} */}
//                     --
//                   </h1>
//                   <h1 className="basis-[10%] text-ellipsis overflow-x-auto no-scrollbar text-center">
//                     {/* {eachData?.registrationDate || "--"} */}
//                     --
//                   </h1>
//                   <h1
//                     className={`${eachData?.status == "active" ? "bg-green-400" : eachData?.status == "inactive" ? "bg-red-600" : "bg-orange-400"}  basis-[10%] text-center text-[1rem] text-white overflow-x-auto no-scrollbar rounded rounded-[1rem] py-[.5rem]`}
//                   >
//                     {/* {eachData?.status || "--"} */}
//                   </h1>
//                   <button className="basis-[10%] text-center cursor-pointer font-extrabold">
//                     {" "}
//                     . . .{" "}
//                   </button>
//                 </div>
//               );
//             })}
//           </div>
//         </CustomerTable>

{
  /* <div className="overflow-y-auto no-scrollbar max-h-[40vh]">
              {dashboardData?.recent_users?.map((eachData, i) => {
                return (
                  <div className="px-[2rem] py-[1rem] my-[1rem] flex w-full  mx-auto justify-between  items-center bg-[#f8fffb] text-[12px] leading-[16px] font-[500] text-[#000] rounded-[8px] overflow-y-auto no-scrollbar">
                    <h1 key={i} className="basis-[10%] text-center">
                      {i + 1}
                    </h1>
                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                      {eachData?.fullname || "--"}
                    </h1>
                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                      {eachData.email || "--"}
                    </h1>
                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                      {/* {eachData?.phone || "--"} */
}
// --
//   </h1>
//   <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
//     {/* {eachData?.address || "--"} */}
//     --
//   </h1>
//   <h1 className="basis-[10%] text-ellipsis overflow-x-auto no-scrollbar text-center">
//     {/* {eachData?.registrationDate || "--"} */}
//     --
//   </h1>
//   <h1
//     className={`${eachData?.status == "active" ? "bg-green-400" : eachData?.status == "inactive" ? "bg-red-600" : "bg-orange-400"}  basis-[10%] text-center text-[1rem] text-white overflow-x-auto no-scrollbar rounded rounded-[1rem] py-[.5rem]`}
//   >
//     {/* {eachData?.status || "--"} */}
//   </h1>

//   <FormButton
//     btnClassName={"basis-[10%]  rounded rounded-[10px] "}
//     bntText={". . ."}
//     onClick={() => console.log("handle view details")}
//   />
// </div>
//     );
//   })}
// </div> */}
