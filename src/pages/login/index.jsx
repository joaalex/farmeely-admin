import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { dashboardPathName } from "../../routers/pathName";
import { eyeOpen } from "../../assets/icons";
import FormButton from "../../components/form-button";
import SearchInput from "../../components/input";
import { _LOGIN } from "../../redux/auth/authAction";
import { toastify } from "../../utils/toastify/toastify";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Enter a valid email address")
        .required("Email is required"),
      password: Yup.string()
        .matches(
          /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*()_+,.\\/;':"-]).{8,}$/,
          "Must At Least 8 Characters, One Uppercase, One Lowercase, One Number and one special case Character",
        )
        .required("Password is required"),
    }),
    onSubmit: async (values) => {
      try {
        const res = await dispatch(_LOGIN(values)).unwrap();
        console.log("res", res?.token);
        sessionStorage.setItem("adminToken", res?.token);
        toastify("success", res?.message);
        navigate(dashboardPathName);
      } catch (err) {
        toastify("error", err.message);
      }
    },
  });

  return (
    <>
      <div
        className="fixed flex justify-center items-center h-screen w-full bg-opacity-35 bg-black"
        // onClick={()=>{console.log("handleCloseModal")}}
      >
        <div
          className="w-[31.25rem] bg-white px-[2.2rem] border border-[#d9d9d9] rounded-[10px] mx-auto"
          // ref={"targetRef"}
        >
          <div className=" my-[2rem] ">
            <h1 className="font-[700] text-[24px] leading-[30px]">Login</h1>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              formik.handleSubmit();
              return false;
            }}
          >
            <div className="w-full">
              <div className="w-full">
                <div>
                  <p className="text-[14px] leading-[17px] font-[500] text-[#777]">
                    Email Address
                  </p>
                  <div className=" py-[1rem]  border border-[#d9d9d9] mt-[1rem] rounded-[10px] px-[1rem]">
                    <SearchInput
                      className={"w-full bg-[#fff]"}
                      name={"email"}
                      type={"email"}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.email}
                    />
                  </div>
                </div>
                {formik.touched.email && formik.errors.email ? (
                  <div className="text-[10px]  text-[#fc3133]">
                    {formik.errors.email}
                  </div>
                ) : null}

                <div className="my-[1.5rem]">
                  <p className="text-[14px] leading-[17px] font-[500] text-[#777]">
                    Password
                  </p>
                  <div className=" py-[1rem] border border-[#d9d9d9] mt-[1rem] rounded-[10px] px-[1rem]">
                    <SearchInput
                      className={"w-full bg-[#fff] !mb-0"}
                      name={"password"}
                      onClickImgII={() => setShowPassword(!showPassword)}
                      type={showPassword ? "text" : "password"}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.password}
                      img={eyeOpen}
                    />
                  </div>
                  {formik.touched.password && formik.errors.password ? (
                    <div className="text-[10px] text-[#fc3133]">
                      {formik.errors.password}
                    </div>
                  ) : null}

                  <div className="mt-[1.5rem]">
                    <a href="#" className="text-[#fc3133]">
                      Forget Password?
                    </a>
                  </div>
                </div>

                <FormButton
                  isLoading={loading}
                  type={"submit"}
                  btnClassName={"mb-[2rem] !bg-[#006d95] w-full rounded-[10px]"}
                  bntText={"Confirm"}
                />
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
