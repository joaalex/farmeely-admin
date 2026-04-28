import { useEffect, useState } from "react";
import CustomerTable from "./components/customer-table";
import { toastify } from "../../utils/toastify/toastify";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginPathName } from "../../routers/pathName";
import {
  _CUSTOMERS,
  _UPDATE_CUSTOMER_STATUS,
} from "../../redux/customer/customerAction";
import Spinner from "../../components/spinner/spinner";
import CustomerModal from "./components/customer-modal";
import { setCustomerId } from "../../redux/customer/customerSlice";

const Customers = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { allCustomers, loading, updateLoading, singleLoading, customerId } =
    useSelector((state) => state.customer);

  useEffect(() => {
    (async () => {
      try {
        const res = await dispatch(_CUSTOMERS()).unwrap();
        console.log("res", res);
      } catch (err) {
        if (
          err?.error?.status == "401" ||
          err?.message == "Unauthorized Access - Invalid or expired token"
        ) {
          navigate(loginPathName);
        }
        toastify("error", err.message);
        console.log(err.message);
      }
    })();
  }, []);

  const [updateCustomerData, setUpdateCustomerData] = useState({
    user_id: "",
    isOtpVerified: true,
  });

  const [openCustomerModal, setOpenCustomerModal] = useState(false);

  const handleToggleVerification = async () => {
    try {
      const res = await dispatch(
        _UPDATE_CUSTOMER_STATUS(updateCustomerData),
      ).unwrap();
      console.log("res", res);
      toastify("success", res?.message);
      dispatch(_CUSTOMERS());
    } catch (err) {
      toastify("error", err.message);
    }
  };

  const handleToggleCustomerModal = () => {
    setOpenCustomerModal((prev) => !prev);
  };

  return (
    <>
      {openCustomerModal && (
        <CustomerModal toggleModal={handleToggleCustomerModal} />
      )}
      <div className="w-[80vw]  mx-auto h-screen overflow-y-auto no-scrollbar ">
        <h1 className="text-[2rem] font-[700] text-[#000]">Customers</h1>

        <div className=" top-0 z-50 flex justify-center  w-full bg-opacity-35 ">
          <CustomerTable title_val={"All Customers"}>
            {loading ? (
              <div className="w-full flex justify-center mx-auto mt-4">
                <Spinner />
              </div>
            ) : allCustomers?.users?.length < 1 ? (
              <div className="text-center mt-[1rem] text-[12px]">
                No Record Found
              </div>
            ) : (
              <div className="overflow-y-auto no-scrollbar max-h-[65vh]">
                {allCustomers?.users?.map((eachData, i) => {
                  return (
                    <div className="px-[2rem] py-[1rem] my-[1rem] flex w-full  mx-auto justify-between  items-center bg-[#f8fffb] text-[12px] leading-[16px] font-[500] text-[#000] rounded-[8px] overflow-y-auto no-scrollbar">
                      <h1 key={i} className="basis-[10%] text-center">
                        {i + 1}
                      </h1>
                      <h1
                        className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-blue-600 cursor-pointer text-center"
                        onClick={() => {
                          handleToggleCustomerModal();
                        }}
                        onMouseEnter={() => {
                          dispatch(setCustomerId(eachData?.customer_id));
                        }}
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
                        disabled={
                          eachData?.isOtpVerified == true ? true : false
                        }
                        className={`basis-[10%] 
                      ${
                        eachData?.isOtpVerified == true
                          ? "bg-green-400"
                          : "bg-red-600"
                      } text-center  text-white py-[.5rem] rounded rounde-[20px] ${eachData?.isOtpVerified == true ? "cursor-not-allowed" : "cursor-pointer"} `}
                        onClick={() => {
                          dispatch(setCustomerId(eachData?.customer_id));

                          handleToggleVerification();
                        }}
                        onMouseEnter={() => {
                          setUpdateCustomerData({
                            ...updateCustomerData,
                            user_id: eachData?.customer_id,
                          });
                        }}
                      >
                        {customerId == eachData?.customer_id &&
                        updateLoading ? (
                          <Spinner />
                        ) : (
                          (eachData?.isOtpVerified == true
                            ? "Verified"
                            : "Not verified") || "--"
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </CustomerTable>
        </div>
      </div>
    </>
  );
};

export default Customers;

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
