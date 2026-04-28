import Spinner from "../../../components/spinner/spinner";

const DashboardCardComponent = ({ title, value, img, loading }) => {
  return (
    <>
      <div className="">
        <div className="bg-[#f8fffb] shadow-xl  px-[2rem] py-[1rem] flex flex-col gap-[2rem] w-[20rem] font-[500] rounded-[8px] ">
          <h1 className="text-[1rem] font-[700] ">{title}</h1>
          <div className="flex items-center gap-2">
            <h1 className="text-[2rem] font-[700] ">
              {loading ? <Spinner /> : value}
            </h1>
            {img && (
              <div>
                <img src={img} alt="icon" />
              </div>
            )}
          </div>
        </div>

        {/* <div className="min-w-[16rem] h-[8.75rem] px-[1.5rem] bg-[#fff] rounded-[10px]">
          <div className=" h-[40px] my-[1rem] bg-[#f8f9fb]  w-[2.5rem] rounded-full">
            <img src={img} alt="" />
          </div>
          <h1 className="text-[28px] text-wrap leading-[34.13px] font-[600]">
            &#x20A6; {value || 0}
          </h1>
          <h1 className="text-[12px] text-[#777777] font-[400]">{title}</h1>
        </div> */}
      </div>
    </>
  );
};

export default DashboardCardComponent;
