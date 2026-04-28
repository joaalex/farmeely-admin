import { useFormik } from "formik";
import * as Yup from "yup";
import FormButton from "../form-button";
import SearchInput from "../input";
import { toastify } from "../../utils/toastify/toastify";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { _SEND_NOTIFICATION } from "../../redux/notifiication/notificationAction";

const SendNotificationModal = ({ toggleModal, sendNotificationFunc }) => {
  //   const handleSendNotificationFunc = async (values) => {
  //     try {
  //     } catch (err) {
  //       toastify("error", err.message);
  //     }
  //   };

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading } = useSelector((state) => state.notification);

  const formik = useFormik({
    initialValues: {
      title: "",
      body: "",
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Title is required"),
      body: Yup.string().required("Body is required"),
    }),
    onSubmit: async (values) => {
      try {
        console.log("value", values);
        const res = await dispatch(_SEND_NOTIFICATION(values)).unwrap();
        console.log("res", res);
        toastify("success", res?.message);
        toggleModal();
      } catch (err) {
        toastify("error", err.message);
      }
    },
  });

  return (
    <>
      <div className="fixed top-0 w-full flex justify-center h-screen items-center  backdrop-blur-lg z-10">
        <div className="flex justify-center w-[30vw] h-[60vh]  bg-[#fff] rounded-[8px] px-[1.5rem] py-[2.5rem] drop-shadow-2xl shadow-[#00000029]">
          <div
            className="absolute right-[1rem] top-[.5rem] bg-[#179676]  cursor-pointer ${btnClassName}`}
        onClick={onClick}] text-white rounded rounded-full px-[.5rem] cursor-pointer"
            onClick={toggleModal}
          >
            x
          </div>

          <div className="text-center w-full">
            <h1 className="text-[1.2rem] font-bold">Send Notification Modal</h1>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                formik.handleSubmit();
                return false;
              }}
            >
              <div className="w-full mt-[1rem]">
                <div className="w-full">
                  <SearchInput
                    labelText={"Title"}
                    className={
                      "w-full text-[1rem]! py-[1rem] px-[1rem] rounded rounded-[10px] "
                    }
                    lClassName={""}
                    value={formik.values.title}
                    name={"title"}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder={"Enter Notification Title"}
                    dClassName={"my-[.5rem]"}
                  />
                </div>
                {formik.touched.title && formik.errors.title ? (
                  <div className="text-[10px]  text-[#fc3133]">
                    {formik.errors.title}
                  </div>
                ) : null}

                <div className="w-full">
                  <label htmlFor="body">Body</label>
                  <textarea
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    name={"body"}
                    id="body"
                    value={formik.values.body}
                    className="w-full h-[12vw] text-[1rem]! py-[1rem] bg-[#f7f8fa] px-[1rem] rounded rounded-[10px]"
                  ></textarea>
                </div>
                {formik.touched.body && formik.errors.body ? (
                  <div className="text-[10px]  text-[#fc3133]">
                    {formik.errors.body}
                  </div>
                ) : null}
                <div>
                  <FormButton
                    type={"submit"}
                    bntText={"Send"}
                    btnClassName={"text-white mt-[2rem] px-[2rem] rounded"}
                    onClick={sendNotificationFunc}
                    isLoading={loading}
                  />
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default SendNotificationModal;

{
  /* <div>
                <button onClick={onClose} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded">Close</button>
            </div> */
}
