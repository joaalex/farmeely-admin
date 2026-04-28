// import { useSelector } from "react-redux";
// import { RecentTransactionData } from "../../../utils/static-datas/recent-transaction-data";
// import Spinner from "../../../components/spinner/spinner";

import Spinner from "../../../components/spinner/spinner";
import { customerTableHead } from "../../../utils/static-datas/cuatomer-table-head";
// import customerTableData from "../../../utils/static-datas/customer-table-data";

const CustomerTable = ({title_val, children }) => {
  //   const { loading } = useSelector((state) => state.customer);
  const loading = false;

  

  return (
    <>
        
        <div className="mt-[2rem] bg-[#fff] w-full mx-auto px-[2rem] py-[2rem] rounded-[10px] shadow-lg">
          <h1 className="font-bold"> {title_val}</h1>
          <div className="mt-[1.5rem] px-[2rem] py-[1rem] bg-[#f5f7fa] rounded rounded-[10px]">
            <div className="bg-[#f8fffb] px-[2rem] py-[1.5rem] flex w-full] mx-auto justify-between  my-[1rem] text-[12px] leading-[16px] font-[500] text-[#777] rounded-[8px] ">
              {customerTableHead?.map((headData) => {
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

            {children}
          </div>
        </div>
        
    </>
  );
};

export default CustomerTable;




{/* <div className="  mt-[1.5rem]">
  <div className="bg-[#f8fffb] px-[2rem] py-[1rem] flex w-full justify-between  text-[12px] leading-[16px] font-[500] text-[#777] rounded-[8px] ">
    {customerTableHead?.map((headData) => {
      return (
        <h1 key={headData?.id} className="basis-[10%] font-[700] text-center">
          {headData?.name}
        </h1>
      );
    })}
  </div>
  {loading ? (
    <div className="w-[20%] mx-auto mt-[1rem]">
      <Spinner />
    </div>
  ) : singleCustomerEcardData?.length < 1 ? (
    <div className="text-center mt-[1rem] text-[12px]">
      No Record Found
    </div>
  ) : (
    singleCustomerEcardData?.slice(0, 6).map((recData, i) => {
      return (
        <>
          <div
            key={i}
            className="px-[2rem] py-[1rem] my-[1rem] flex w-full justify-between border border-[#f8f9fb] text-[12px] leading-[16px] font-[500] text-[#000] rounded-[8px] overflow-y-auto no-scrollbar"
          >
            <h1 className="basis-[10%] text-center">
              {recData?.ecard_name}
            </h1>
            <h1 className="basis-[10%] text-center">
              {recData?.product?.minimum_frequency}
            </h1>
            <h1 className="basis-[10%] text-center">
              {recData?.product?.minimum_amount}
            </h1>
            <h1 className="basis-[10%] text-center">
              {recData?.product?.minimum_frequency}
            </h1>
            <h1 className="basis-[10%] text-center">
              {" "}
              {recData?.product?.minimum_duration}days
            </h1>
            <h1 className="basis-[10%] text-center">
              {recData?.created_date?.split("T")[0]}
            </h1>
            <h1 className="basis-[10%] text-center">
              {getEndDate(Number(recData?.product?.minimum_duration))}
            </h1>
          </div>
        </>
      );
    })
  )}
</div> */}