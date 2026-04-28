import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toastify } from "../../utils/toastify/toastify";
import { loginPathName } from "../../routers/pathName";
import { _EXPATRIATES_REQUESTS } from "../../redux/expatriate/expatriateAction";
import ExpatriatesTable from "./components/expatriate-table";
import Spinner from "../../components/spinner/spinner";
import { editIcon } from "../../assets/icons";
import { setExpatriateId } from "../../redux/expatriate/expatriateSlice";

const Expatriates = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { expartriateData, loading } = useSelector((state) => state.expatriate);
  console.log("allExpatriates", expartriateData);

  useEffect(() => {
    (async () => {
      try {
        const res = await dispatch(_EXPATRIATES_REQUESTS()).unwrap();
        console.log("res", res);
      } catch (err) {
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

  return (
    <>
      <div className=" bg-[#fff] w-full mx-auto px-[2rem] py-[2rem] rounded-[10px] shadow-lg">
        <h1 className="font-bold text-[2rem]"> Expatriate </h1>
        <div className="mt-[1.5rem] px-[2rem] py-[1rem] bg-[#f5f7fa] rounded rounded-[10px]">
          <ExpatriatesTable>
            {loading ? (
              <div className="w-full flex justify-center mx-auto mt-4">
                <Spinner />
              </div>
            ) : expartriateData?.requests?.length < 1 ? (
              <div className="text-center mt-[1rem] text-[12px]">
                No Record Found
              </div>
            ) : (
              <div className="overflow-y-auto no-scrollbar max-h-[65vh]">
                {expartriateData?.requests?.map((eachData, i) => {
                  console.log("eachData", eachData);
                  return (
                    <div className="px-[2rem] py-[1rem] my-[1rem] flex w-full  mx-auto justify-between  items-center bg-[#f8fffb] text-[12px] leading-[16px] font-[500] text-[#000] rounded-[8px] overflow-y-auto no-scrollbar">
                      <h1 key={i} className="basis-[10%] text-center">
                        {i + 1}
                      </h1>
                      <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                        {eachData?.items[0]?.item_name?.toUpperCase() || "--"}
                      </h1>
                      <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                        {eachData?.total_amount?.toLocaleString() || "--"}
                      </h1>
                      <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                        {eachData?.delivery_country || "--"}
                      </h1>
                      <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                        {eachData?.delivery_address || "--"}
                      </h1>
                      <h1 className="basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center">
                        {eachData?.preferred_delivery_date?.split("T")[0] ||
                          "--"}
                      </h1>
                      {/* <h1 className={` basis-[10%] overflow-x-auto no-scrollbar text-ellipsis text-center `}>
                        {eachData?.status || "--"}
                      </h1> */}

                      <div className="basis-[10%] flex justify-center items-center gap-[5px]">
                        <h1
                          className={`   overflow-x-auto no-scrollbar text-ellipsis text-center ${eachData?.status == "in_progress" ? "text-orange-500" : eachData?.status == "processing" ? "text-yellow-500" : eachData?.status == "group_completed" ? "text-blue-500" : eachData?.status == "completed" ? "text-green-500" : "text-gray-500"}`}
                        >
                          {eachData?.status?.toUpperCase() || "--"}
                        </h1>

                        <img
                          src={editIcon}
                          width={"15px"}
                          alt=""
                          className="cursor-pointer"
                          // onClick={handleToggleUpdateModal}
                          onMouseEnter={() =>
                            dispatch(setExpatriateId(eachData?.request_id))
                          }
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </ExpatriatesTable>
        </div>
      </div>
    </>
  );
};

export default Expatriates;
