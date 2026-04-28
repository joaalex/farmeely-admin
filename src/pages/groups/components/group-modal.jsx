import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginPathName } from "../../../routers/pathName";
import { toastify } from "../../../utils/toastify/toastify";
import { _GET_FARMEELY_GROUP_DETAILS } from "../../../redux/group/groupAction";
import { joinedUserTableHead } from "../../../utils/static-datas/group-table-head";

const GroupModal = ({ toggleModal }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singleGroup, singleGroupLoading, groupId } = useSelector(
    (state) => state.group,
  );

  useEffect(() => {
    (async () => {
      try {
        const res = await dispatch(
          _GET_FARMEELY_GROUP_DETAILS(groupId),
        ).unwrap();
        console.log("res", res);
        toastify("success", res?.message);
      } catch (err) {
        if (
          err?.error?.status == "401" ||
          err?.message == "Unauthorized Access - Invalid or expired token"
        ) {
          navigate(loginPathName);
          toastify("error", "Your session has expired. Please log in again.");
        }
      }
    })();
  }, []);
  return (
    <>
      <div className="fixed top-0 w-full flex justify-center h-screen items-center  backdrop-blur-lg z-10">
        <div className="bg-[#fff] py-[1rem] absolute rounded rounded-[10px]">
          <h1 className="text-[2rem] text-center font-bold">
            Farmeely Details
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
                {singleGroupLoading ? (
                  <div className="flex justify-center items-center h-full ">
                    <h1 className="text-[1rem] font-[500] text-[#000]">
                      Loading...
                    </h1>
                  </div>
                ) : (
                  <>
                    <div className="max-w-[80vw] mx-auto flex mt-[2rem] justify-center gap-[15px]">
                      <div className="font-bold text-start">
                        <h1>Product Name :</h1>
                        <h1>City: </h1>
                        <h1>Slots Status : </h1>
                        <h1>Available Slots : </h1>
                        <h1>Price Per Slot : </h1>
                        <h1>Creator Amount : </h1>
                        <h1>Address : </h1>
                        <h1>Total Slots : </h1>
                        <h1>Payment Status : </h1>
                        <h1>Expected Date : </h1>
                        <h1>Created Date : </h1>
                      </div>
                      <div className="text-start">
                        <h1>{singleGroup?.product_name?.toUpperCase()}</h1>
                        <h1>{singleGroup?.city || "--"}</h1>
                        <h1>{singleGroup?.slot_status || "--"}</h1>
                        <h1>{singleGroup?.slots_available || "--"}</h1>
                        <h1>
                          {singleGroup?.price_per_slot?.toLocaleString() ||
                            "--"}
                        </h1>
                        <h1>
                          {singleGroup?.creator_amount?.toLocaleString() ||
                            "--"}
                        </h1>
                        <h1>{singleGroup?.address || "--"}</h1>
                        <h1>{singleGroup?.total_slots || "--"}</h1>
                        <h1>{singleGroup?.payment_status || "--"}</h1>
                        <h1>
                          {singleGroup?.expected_date?.split("T")[0] || "--"}
                        </h1>
                        <h1>
                          {singleGroup?.created_at?.split("T")[0] || "--"}
                        </h1>
                      </div>
                    </div>

                    <div className="mt-[2rem] bg-[#fff] w-full mx-auto px-[2rem] py-[2rem] rounded-[10px]">
                      <h1 className="text-start font-bold ">Joined Users</h1>

                      <div className="mt-[1.5rem] px-[2rem] py-[1rem] bg-[#f5f7fa] rounded rounded-[10px]">
                        <div className="bg-[#f8fffb] px-[2rem] py-[1.5rem] flex w-full] mx-auto justify-between  my-[1rem] text-[12px] leading-[16px] font-[500] text-[#777] rounded-[8px] overflow-y-auto no-scrollbar gap-[10px]">
                          {joinedUserTableHead?.map((headData) => {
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
                        {singleGroup?.joined_users?.length < 1 ? (
                          <div className="text-center mt-[1rem] text-[12px]">
                            No Record Found
                          </div>
                        ) : (
                          <div className="overflow-y-auto no-scrollbar max-h-[40vh]">
                            {singleGroup?.joined_users?.map((eachData, i) => {
                              return (
                                <div className="px-[2rem] py-[1rem] my-[1rem] flex w-full  mx-auto justify-between  items-center bg-[#f8fffb] text-[12px] leading-[16px] font-[500] text-[#000] rounded-[8px] overflow-y-auto no-scrollbar">
                                  <h1
                                    key={i}
                                    className="basis-[10%] text-center"
                                  >
                                    {i + 1}
                                  </h1>
                                  <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis cursor-pointer text-center">
                                    {eachData?.user_email || "--"}
                                  </h1>

                                  <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                    {eachData?.slots_joined || "--"}
                                  </h1>
                                  <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis cursor-pointer text-center">
                                    {eachData?.pending_slots || "--"}
                                  </h1>

                                  <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                    {eachData?.amount_paid?.toLocaleString() ||
                                      "--"}
                                    
                                  </h1>
                                  <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                    {eachData?.pending_amount?.toLocaleString() ||
                                      "--"}
                                  </h1>
                                  <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                    {eachData?.is_paid ||
                                      "--"}
                                  </h1>
                                  <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                                    {eachData?.joined_at?.split("T")[0] || "--"}
                                  </h1>
                                  {/* <h1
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
                                  </h1> */}
                                </div>
                              );
                            })}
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

export default GroupModal;
