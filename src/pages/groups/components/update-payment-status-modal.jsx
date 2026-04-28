import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toastify } from "../../../utils/toastify/toastify";
import {
  _GET_FARMEELY_GROUP_DETAILS,
  _GET_FARMEELY_GROUPS,
  _UPDATE_FARMEELY_GROUP_STATUS,
} from "../../../redux/group/groupAction";
import { loginPathName } from "../../../routers/pathName";
import FormButton from "../../../components/form-button";

const UpdatePaymentStatusModal = ({ toggleModal }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    groupId,
    updateGroupLoading,
    updateGroup,
    singleGroup,
    singleGroupLoading,
  } = useSelector((state) => state.group);

  console.log("singleGroup", singleGroup);

  const [status, setStatus] = useState("");
  const payload = { status: status, id: groupId };

  useEffect(() => {
    (async () => {
      try {
        const res = await dispatch(
          _GET_FARMEELY_GROUP_DETAILS(groupId),
        ).unwrap();
        // console.log("res", res);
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

  const handleUpdatePayment = async () => {
    try {
      const res = await dispatch(
        _UPDATE_FARMEELY_GROUP_STATUS(payload),
      ).unwrap();
      console.log("res", res);
      toastify("success", res?.message);
      toggleModal();
      await dispatch(_GET_FARMEELY_GROUPS()).unwrap();
    } catch (err) {
      if (
        err?.error?.status == "401" ||
        err?.message == "Unauthorized Access - Invalid or expired token"
      ) {
        navigate(loginPathName);
        toastify("error", "Your session has expired. Please log in again.");
      }
    }
  };

  return (
    <>
      <div className="fixed top-0 w-full flex justify-center h-screen items-center  backdrop-blur-lg z-10">
        <div className="bg-[#fff] py-[3rem] px-[3rem] absolute rounded rounded-[10px]">
          <h1 className="text-[1rem] text-center font-bold">
            Update Payment Status
          </h1>

          <div
            className="absolute right-[1rem] top-[.5rem] bg-[#179676]  cursor-pointer ${btnClassName}`}
            onClick={onClick}] text-white rounded rounded-full px-[.5rem] cursor-pointer"
            onClick={toggleModal}
          >
            x
          </div>
          <div className="w-full flex items-center justify-center my-[1rem]">
            <form action="">
              <select
                name="status"
                id=""
                className="w-full"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="">
                  {singleGroupLoading
                    ? "Loading..."
                    : singleGroup?.farmeely_status == "in_progress"
                      ? "In Progress"
                      : singleGroup?.farmeely_status == "group_completed"
                        ? "Group Completed"
                        : singleGroup?.farmeely_status == "processing"
                          ? "Processing"
                          : singleGroup?.farmeely_status == "completed"
                            ? "Completed"
                            : "Select Status"}
                </option>
                <option value="in_progress">In Progress</option>
                <option value="group_completed">Group Completed</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
              </select>

              <FormButton
                bntText={"Update"}
                btnClassName={
                  "rounded rounded-[10px] mx-auto w-full mt-[1rem] "
                }
                onClick={handleUpdatePayment}
                isLoading={updateGroupLoading}
              />
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default UpdatePaymentStatusModal;
