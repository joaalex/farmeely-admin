import { useEffect } from "react";
import { toastify } from "../../../utils/toastify/toastify";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { _SINGLE_CUSTOMER } from "../../../redux/customer/customerAction";
import { loginPathName } from "../../../routers/pathName";
import { farmeelyTableHead } from "../../../utils/static-datas/farmeely-table-head";
import { expatriateTableHead } from "../../../utils/static-datas/expatriate-table-head";

const CustomerModal = ({ toggleModal }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { customerId, singleCustomer, singleLoading } = useSelector(
    (state) => state.customer,
  );

  // const { expartriateData, loading } = useSelector((state) => state.expatriate);

  console.log("singleCustomer", singleCustomer);

  useEffect(() => {
    (async () => {
      try {
        const res = await dispatch(_SINGLE_CUSTOMER(customerId)).unwrap();
        toastify("success", res?.message);
      } catch (err) {
        if (
          err.message == "Unauthorized Access - Invalid or expired token" ||
          err?.error?.status == "401"
        ) {
          navigate(loginPathName);
        }
        toastify("error", err.message);
      }
    })();
  }, [customerId]);

  return (
    <>
      <div className="fixed top-0 w-full flex justify-center h-screen items-center  backdrop-blur-lg z-10">
        <div className="bg-[#fff] py-[1rem] absolute rounded rounded-[10px]">
          <h1 className="text-[2rem] text-center font-bold">
            Customer Details
          </h1>

          <div
            className="absolute right-[1rem] top-[.5rem] bg-[#179676]  cursor-pointer ${btnClassName}`}
        onClick={onClick}] text-white rounded rounded-full px-[.5rem] cursor-pointer"
            onClick={toggleModal}
          >
            x
          </div>
          <div className="flex justify-center w-[70vw] h-[90vh] backdrop-blur-2xl bg-[#fff] rounded-[8px] px-[1.5rem] py-[.5rem]">
            <div className="text-center w-full  py-[.3rem] overflow-y-auto no-scrollbar ">
              <div>
                {singleLoading ? (
                  <div className="flex justify-center items-center h-full ">
                    <h1 className="text-[1rem] font-[500] text-[#000]">
                      Loading...
                    </h1>
                  </div>
                ) : (
                  <>
                    <div className="max-w-[80vw] mx-auto flex mt-[2rem] justify-center gap-[15px]">
                      <div className="font-bold text-start">
                        <h1>Full Name :</h1>
                        <h1>Email : </h1>
                        <h1>Phone Number : </h1>
                        <h1>City: </h1>
                        <h1>Referrer Code : </h1>
                        <h1>Referrer By : </h1>
                        <h1>Is Verified : </h1>
                        <h1>FMC Token : </h1>
                        <h1>Sign Up Channel : </h1>
                      </div>
                      <div className="text-start">
                        <h1>{singleCustomer?.user?.fullname?.toUpperCase()}</h1>
                        <h1>{singleCustomer?.user?.email || "--"}</h1>
                        <h1>{singleCustomer?.user?.phone_number || "--"}</h1>
                        <h1>{singleCustomer?.user?.city || "--"}</h1>
                        <h1>
                          {singleCustomer?.user?.referrer_code?.toLowerCase() ||
                            "--"}
                        </h1>
                        <h1>
                          {singleCustomer?.user?.who_referred_customer || "--"}
                        </h1>
                        <h1>{singleCustomer?.user?.isOtpVerified || "--"}</h1>
                        <h1>{singleCustomer?.user?.fcmToken || "--"}</h1>
                        <h1>{singleCustomer?.user?.signup_channel || "--"}</h1>
                      </div>
                    </div>

                    <div className="flex gap-[20px] justify-center mt-[50px]">
                      <div className="w-[10vw] bg-[#fff] px-[20px] round rounded-[10px] shadow-xl drop-shadow-l py-[.5rem]">
                        <h1 className="text-[12px] font-bold">
                          Total Expatriate Requests
                        </h1>
                        <h1 className="text-[2rem]">
                          {singleCustomer?.stats?.total_expatriate_requests ||
                            "0"}
                        </h1>
                      </div>
                      <div className="w-[10vw] bg-[#fff] px-[20px] round rounded-[10px] shadow-xl drop-shadow-l py-[.5rem]">
                        <h1 className="text-[12px] font-bold">
                          Total Farmeely Joined
                        </h1>
                        <h1 className="text-[2rem]">
                          {singleCustomer?.stats?.total_farmeely_joined || "0"}
                        </h1>
                      </div>
                      <div className="w-[10vw] bg-[#fff] px-[20px] round rounded-[10px] shadow-xl drop-shadow-l py-[.5rem]">
                        <h1 className="text-[12px] font-bold">Total Spent</h1>
                        <h1 className="text-[2rem]">
                          {singleCustomer?.stats?.total_spent || "0"}
                        </h1>
                      </div>
                    </div>

                    <div className="mt-[2rem] bg-[#fff] w-full mx-auto px-[2rem] py-[2rem] rounded-[10px]">
                      <h1 className="text-start font-bold ">Farmeely Groups</h1>

                      <div className="mt-[1.5rem] px-[2rem] py-[1rem] bg-[#f5f7fa] rounded rounded-[10px]">
                        <div className="bg-[#f8fffb] px-[2rem] py-[1.5rem] flex w-full] mx-auto justify-between  my-[1rem] text-[12px] leading-[16px] font-[500] text-[#777] rounded-[8px] overflow-y-auto no-scrollbar gap-[10px]">
                          {farmeelyTableHead?.map((headData) => {
                            return (
                              <h1
                                key={headData?.id}
                                className="basis-[10%] font-[700] text-center"
                              >
                                {headData?.name}
                              </h1>
                            );
                          })}
                        </div>
                        {singleCustomer?.farmeely_groups?.length < 1 ? (
                          <div className="text-center mt-[1rem] text-[12px]">
                            No Record Found
                          </div>
                        ) : (
                          <div className="overflow-y-auto no-scrollbar max-h-[40vh]">
                            {singleCustomer?.farmeely_groups?.map(
                              (eachData, i) => {
                                return (
                                  <div className="px-[2rem] py-[1rem] my-[1rem] flex w-full  mx-auto justify-between  items-center bg-[#f8fffb] text-[12px] leading-[16px] font-[500] text-[#000] rounded-[8px] overflow-y-auto no-scrollbar">
                                    <h1
                                      key={i}
                                      className="basis-[10%] text-center"
                                    >
                                      {i + 1}
                                    </h1>
                                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis cursor-pointer text-center">
                                      {eachData?.product_name?.toUpperCase() ||
                                        "--"}
                                    </h1>

                                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                      {eachData.price_per_slot?.toLocaleString() ||
                                        "--"}
                                    </h1>
                                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis cursor-pointer text-center">
                                      {eachData?.creator_amount?.toLocaleString() ||
                                        "--"}
                                    </h1>

                                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                      {eachData?.address || "--"}
                                      --
                                    </h1>
                                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                      {eachData?.city || "--"}
                                    </h1>
                                    <h1
                                      className={`  basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center ${eachData?.slot_status == "closed" ? "text-red-500" : "text-green-500"}`}
                                    >
                                      {eachData?.slot_status || "--"}
                                    </h1>
                                    <h1
                                      className={`  basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center ${eachData?.payment_status == "pending" ? "text-orange-500" : "text-green-500"}`}
                                    >
                                      {eachData?.payment_status || "--"}
                                    </h1>
                                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                      {eachData?.slots_available || "--"}
                                    </h1>
                                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                      {eachData?.total_slots || "--"}
                                    </h1>
                                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                      {eachData?.expected_date?.split("T")[0] ||
                                        "--"}
                                    </h1>
                                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                      {eachData?.created_at?.split("T")[0] ||
                                        "--"}
                                    </h1>
                                  </div>
                                );
                              },
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="mt-[2rem] bg-[#fff] w-full mx-auto px-[2rem] py-[2rem] rounded-[10px] ">
                      <h1 className="text-start font-bold ">
                        Expatriate Requests
                      </h1>

                      <div className="mt-[1.5rem] px-[2rem] py-[1rem] bg-[#f5f7fa] rounded rounded-[10px]">
                        <div className="bg-[#f8fffb] px-[2rem] py-[1.5rem] flex w-full] mx-auto justify-between  my-[1rem] text-[12px] leading-[16px] font-[500] text-[#777] rounded-[8px] overflow-y-auto no-scrollbar gap-[10px]">
                          {expatriateTableHead?.map((headData) => {
                            return (
                              <h1
                                key={headData?.id}
                                className="basis-[10%] font-[700] text-center"
                              >
                                {headData?.name}
                              </h1>
                            );
                          })}
                        </div>
                        {singleCustomer?.expatriate_requests?.length < 1 ? (
                          <div className="text-center mt-[1rem] text-[12px]">
                            No Record Found
                          </div>
                        ) : (
                          <div className="overflow-y-auto no-scrollbar max-h-[40vh]">
                            {singleCustomer?.expatriate_requests?.map(
                              (eachData, i) => {
                                return (
                                  <div className="px-[2rem] py-[1rem] my-[1rem] flex w-full  mx-auto justify-between  items-center bg-[#f8fffb] text-[12px] leading-[16px] font-[500] text-[#000] rounded-[8px] overflow-y-auto no-scrollbar">
                                    <h1
                                      key={i}
                                      className="basis-[10%] text-center"
                                    >
                                      {i + 1}
                                    </h1>
                                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                      {eachData?.items[0]?.item_name?.toUpperCase() ||
                                        "--"}
                                    </h1>
                                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                      {eachData?.total_amount?.toLocaleString() ||
                                        "--"}
                                    </h1>
                                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                      {eachData?.delivery_country || "--"}
                                    </h1>
                                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                      {eachData?.delivery_address || "--"}
                                    </h1>
                                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                      {eachData?.preferred_delivery_date?.split(
                                        "T",
                                      )[0] || "--"}
                                    </h1>
                                    <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                      {eachData?.status || "--"}
                                    </h1>
                                  </div>
                                );
                              },
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomerModal;
