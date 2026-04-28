import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginPathName } from "../../routers/pathName";
import { _GET_FARMEELY_GROUPS } from "../../redux/group/groupAction";
import Spinner from "../../components/spinner/spinner";
import GroupTable from "./components/group-table";
import GroupModal from "./components/group-modal";
import { setGroupId } from "../../redux/group/groupSlice";
import { editIcon } from "../../assets/icons";
import UpdatePaymentStatusModal from "./components/update-payment-status-modal";
import FormButton from "../../components/form-button";
import CreateFarmeelyGroupModal from "./components/create-farmeely-group-modal";

const Groups = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, allGroups } = useSelector((state) => state.group);
  console.log("allGroups", allGroups);

  useEffect(() => {
    (async () => {
      try {
        const res = await dispatch(_GET_FARMEELY_GROUPS()).unwrap();
        console.log("res", res);
      } catch (err) {
        if (
          err?.error?.status == "401" ||
          err?.message == "Unauthorized Access - Invalid or expired token"
        ) {
          navigate(loginPathName);
        }
      }
    })();
  }, []);

  const [showGroupModal, setShowGroupModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showCreateGroupModal, setShowCreateGroupModal] = useState(false);

  const handleToggleGroupModal = () => {
    setShowGroupModal((prev) => !prev);
  };
  const handleToggleUpdateModal = () => {
    setShowUpdateModal((prev) => !prev);
  };
  const handleToggleCreateModal = () => {
    setShowCreateGroupModal((prev) => !prev);
  };

  //   const handleToggleEdit = () => {
  // if (openRef.current) {
  //   openRef.current.focus();
  //   openRef.current.click(); // attempts to open dropdown
  // }
  //   };

  return (
    <>
      {showGroupModal ? (
        <GroupModal toggleModal={handleToggleGroupModal} />
      ) : null}

      {showUpdateModal ? (
        <UpdatePaymentStatusModal toggleModal={handleToggleUpdateModal} />
      ) : null}

      {showCreateGroupModal ? (
        <CreateFarmeelyGroupModal toggleModal={handleToggleCreateModal} />
      ) : null}

      <div className=" bg-[#fff] w-full mx-auto px-[2rem] py-[2rem] rounded-[10px] shadow-lg">
        <div className="flex justify-between items-center">
          <h1 className="font-bold text-[2rem]"> Farmeely Group </h1>
          <FormButton
            bntText={"Create Farmeely Group"}
            btnTxtClassName={"text-[.8rem]!"}
            btnClassName={"rounded rounded-[10px] px-[.5rem] "}
            onClick={handleToggleCreateModal}
          />
        </div>

        <div className="mt-[1.5rem] px-[2rem] py-[1rem] bg-[#f5f7fa] rounded rounded-[10px]">
          <GroupTable>
            {loading ? (
              <div className="w-full flex justify-center mx-auto mt-4">
                <Spinner />
              </div>
            ) : allGroups?.groups?.length < 1 ? (
              <div className="text-center mt-[1rem] text-[12px]">
                No Record Found
              </div>
            ) : (
              <div className="overflow-y-auto no-scrollbar max-h-[56vh]">
                {allGroups?.groups?.map((eachData) => {
                  return (
                    <>
                      <div className="px-[2rem] py-[1rem] my-[1rem] flex w-full  mx-auto justify-between  items-center bg-[#f8fffb] text-[12px] leading-[16px] font-[500] text-[#000] rounded-[8px] overflow-y-auto no-scrollbar">
                        {/* <h1 key={i} className="basis-[10%] text-center">
                          {i + 1}
                        </h1> */}
                        <h1
                          className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis cursor-pointer text-blue-500 text-center"
                          onClick={handleToggleGroupModal}
                          onMouseEnter={() => {
                            dispatch(setGroupId(eachData?.farmeely_id));
                          }}
                        >
                          {eachData?.product_name?.toUpperCase() || "--"}
                        </h1>

                        <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                          {eachData.price_per_slot?.toLocaleString() || "--"}
                        </h1>
                        <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis cursor-pointer text-center">
                          {eachData?.creator_amount?.toLocaleString() || "--"}
                        </h1>

                        <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                          {eachData?.address || "--"}
                        </h1>
                        <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                          {eachData?.city || "--"}
                        </h1>
                        <h1
                          className={`  basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center ${eachData?.slot_status == "closed" ? "text-red-500" : "text-green-500"}`}
                        >
                          {eachData?.slot_status?.toUpperCase() || "--"}
                        </h1>

                        <div className="basis-[10%] flex justify-center items-center gap-[5px]">
                          <h1
                            className={`   overflow-x-auto no-scrollbar text-ellipsis text-center ${eachData?.farmeely_status == "in_progress" ? "text-orange-500" : eachData?.farmeely_status == "processing" ? "text-yellow-500" : eachData?.farmeely_status == "group_completed" ? "text-blue-500" : eachData?.farmeely_status == "completed" ? "text-green-500" : "text-gray-500"}`}
                          >
                            {eachData?.farmeely_status?.toUpperCase() || "--"}
                          </h1>

                          {/* <select name="" id="" className="" >
                            <option value="in_progress"></option>
                            <option value="in_progress">In Progress</option>
                            <option value="group_completed">
                              Group Completed
                            </option>
                            <option value="processing">Processing</option>
                            <option value="completed">Completed</option>
                          </select> */}
                          <img
                            src={editIcon}
                            width={"15px"}
                            alt=""
                            className="cursor-pointer"
                            onClick={handleToggleUpdateModal}
                            onMouseEnter={() =>
                              dispatch(setGroupId(eachData?.farmeely_id))
                            }
                          />
                        </div>

                        <h1
                          className={` basis-[10%]   overflow-x-auto no-scrollbar text-ellipsis text-center ${eachData?.payment_status == "pending" ? "text-orange-500" : "text-green-500"}`}
                        >
                          {eachData?.payment_status?.toUpperCase() || "--"}
                        </h1>

                        <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                          {eachData?.slots_available || "--"}
                        </h1>
                        <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                          {eachData?.total_slots || "--"}
                        </h1>
                        <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                          {eachData?.expected_date?.split("T")[0] || "--"}
                        </h1>
                        <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                          {eachData?.created_at?.split("T")[0] || "--"}
                        </h1>
                      </div>
                    </>
                  );
                })}
              </div>
            )}
          </GroupTable>
        </div>
      </div>
    </>
  );
};

export default Groups;
