import * as Yup from "yup";
import { toastify } from "../../../utils/toastify/toastify";
import SearchInput from "../../../components/input";
import FormButton from "../../../components/form-button";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { _PRODUCTS } from "../../../redux/product/productAction";
import { useEffect } from "react";
import { loginPathName } from "../../../routers/pathName";
import SelectInput from "../../../components/select-input/input";
import {
  _CREATE_FARMEELY_GROUP,
  _GET_FARMEELY_GROUPS,
} from "../../../redux/group/groupAction";

const CreateFarmeelyGroupModal = ({ toggleModal, createProductFunc }) => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { createGroupLoading } = useSelector((state) => state.group);
  const { allProducts } = useSelector((state) => state.product);
  // console.log("productData", productData)

  useEffect(() => {
    (async () => {
      try {
        const res = await dispatch(_PRODUCTS()).unwrap();
        console.log("res", res);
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

  const formik = useFormik({
    initialValues: {
      product_id: "",
      city: "",
      expected_date: "",
    },
    validationSchema: Yup.object({
      product_id: Yup.string().required("Product is required"),
      city: Yup.string().required("City is required"),
      expected_date: Yup.string().required("Expected Data is required"),
    }),
    onSubmit: async (values) => {
      console.log("values", values);
      try {
        const res = await dispatch(_CREATE_FARMEELY_GROUP(values)).unwrap();
        dispatch(_GET_FARMEELY_GROUPS());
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
            <h1 className="text-[1.2rem] font-bold">
              Create New Farmeely Group
            </h1>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                formik.handleSubmit();
                return false;
              }}
            >
              <div className="w-full mt-[1rem]">
                <div className="w-full">
                  <select
                    name="product_id"
                    value={formik.values.product_id}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full text-[1rem]! py-[1rem] px-[1rem] rounded rounded-[10px]"
                  >
                    <option value="">Select Product</option>
                    {allProducts?.products?.map((prod) => (
                      <option value={prod?.product_id}>
                        {prod?.product_name}
                      </option>
                    ))}
                  </select>
                </div>
                {formik.touched.product_id && formik.errors.product_id ? (
                  <div className="text-[10px]  text-[#fc3133]">
                    {formik.errors.product_id}
                  </div>
                ) : null}

                <div className="w-full">
                  <SearchInput
                    labelText={"City"}
                    className={
                      "w-full text[1rem]! py-[1rem] px-[1rem] rounded rounded-[10px] "
                    }
                    lClassName={""}
                    value={formik.values.city}
                    name={"city"}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder={"Enter City"}
                    dClassName={"my-[.5rem]"}
                  />
                </div>
                {formik.touched.city && formik.errors.city ? (
                  <div className="text-[10px]  text-[#fc3133]">
                    {formik.errors.city}
                  </div>
                ) : null}

                

                <div className="w-full">
                  <label htmlFor="">Expected Date</label>
                  <input
                    type="date"
                    name="expected_date"
                    value={formik.values.expected_date}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full text-[1rem]! py-[1rem] px-[1rem] rounded rounded-[10px] "
                    placeholder="Pick Expected Date"
                  />
                </div>

                {formik.touched.expected_date && formik.errors.expected_date ? (
                  <div className="text-[10px]  text-[#fc3133]">
                    {formik.errors.expected_date}
                  </div>
                ) : null}

                <div>
                  <FormButton
                    type={"submit"}
                    bntText={"Submit"}
                    btnClassName={"text-white mt-[2rem] px-[2rem] rounded"}
                    isLoading={createGroupLoading}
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

export default CreateFarmeelyGroupModal;