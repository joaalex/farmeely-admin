import { Link } from "react-router-dom";
import { gasLeetIcon } from "../../assets/icons";
import FormButton from "../../components/form-button";
import { dashboardPathName } from "../../routers/pathName";

const NotFound = () => {
  return (
    <div className="flex justify-center items-center h-screen ">
      <div className="text-center ">
        <img
          src={gasLeetIcon}
          className="mx-auto  px-5 py-3 rounded-[10px] mb-[2rem]"
          alt=""
        />
        <h1 className="text-[2rem]">Oops ! Page not found.</h1>
        <p className="text-[3rem]">
          The page you are looking for does not exist.
        </p>
        <Link to={dashboardPathName}>
          <FormButton
            bntText={"Back to Dashboard"}
            btnClassName={
              "!w-fit  px-4 !bg-[#006d95] rounded-[10px] mx-auto mt-[2rem]"
            }
          />
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
