import { expatriateTableHead } from "../../../utils/static-datas/expatriate-table-head";

const ExpatriatesTable = ({children}) => {
  return (
    <>
      <div className="mt-[2rem] bg-[#fff] w-full mx-auto px-[2rem] py-[2rem] rounded-[10px] shadow-lg">
        <div className="mt-[1.5rem] px-[2rem] py-[1rem] bg-[#f5f7fa] rounded rounded-[10px]">
          <div className="bg-[#f8fffb] px-[2rem] py-[1.5rem] flex w-full] mx-auto justify-between  my-[1rem] text-[12px] leading-[16px] font-[500] text-[#777] rounded-[8px] ">
            {expatriateTableHead?.map((headData) => {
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

export default ExpatriatesTable;
