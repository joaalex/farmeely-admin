// import { useEffect } from "react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { _PRODUCTS } from "../../redux/product/productAction";
import { toastify } from "../../utils/toastify/toastify";
import { loginPathName } from "../../routers/pathName";
import Spinner from "../../components/spinner/spinner";
import FormButton from "../../components/form-button";
import CreateProductModal from "./components/products-modal";

const Products = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { allProducts, loading } = useSelector((state) => state.product);
  console.log("allProducts", allProducts);

  useEffect(() => {
    (async () => {
      try {
        const res = await dispatch(_PRODUCTS()).unwrap();
        console.log("res", res);
        toastify("success", res?.message);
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

  const [showProductModal, setShowProductModal] = useState(false);

  const toggleProductModal = () => {
    setShowProductModal((prev) => !prev);
  };
  return (
    <>


      {showProductModal ? (
        <CreateProductModal toggleModal={toggleProductModal} />
      ) : null}

      <div className=" bg-[#fff] w-full mx-auto px-[2rem] py-[1rem] rounded-[10px] shadow-lg">
        <div className="flex justify-between items-center">
          <h1 className="font-bold text-[2rem]"> Products </h1>
          {/* <FormButton
            bntText={"Create Product"}
            btnTxtClassName={"text-[.8rem]!"}
            btnClassName={"rounded rounded-[10px] px-[.5rem] "}
            onClick={toggleProductModal}
          /> */}
        </div>
        <div>
          {loading ? (
            <div className="w-full flex justify-center mx-auto mt-4">
              <Spinner />
            </div>
          ) : allProducts?.products?.length < 1 ? (
            <div className="text-center mt-[1rem] text-[12px]">
              No Record Found
            </div>
          ) : (
            <div className=" flex flex-wrap gap-[20px] mt-[1.5rem] px-[2rem] py-[1rem] bg-[#f5f7fa] rounded rounded-[10px] justify-center h-[86vh] overflow-y-auto no-scrollbar">
              {allProducts?.products?.map((eachData, i) => {
                return (
                  <>
                    <div
                      key={i}
                      className="w-[30vw] shadow-2xl rounded-[10px] p-[1rem] my-[.5rem]"
                    >
                      <div>
                        <img
                          src={eachData?.product_image}
                          alt={eachData?.category}
                        />
                      </div>
                      <div className="px-[1rem] py-[1rem] my-[1rem] flex w-full  mx-auto justify-between  items-center bg-[#f8fffb] text-[12px] leading-[16px] font-[500] gap-[20px] text-[#000] rounded-[8px] overflow-y-auto no-scrollbar">
                        <div className="flex w-full items-center gap-[10px] ">
                          <div className="font-bold ">
                            <h1>Product Name :</h1>
                            <h1>Product Price :</h1>
                            <h1>Slot Price :</h1>
                          </div>

                          <div>
                            <h1>{eachData?.product_name}</h1>
                            <h1>{eachData?.product_price}</h1>
                            <h1>{eachData?.slot_price}</h1>
                          </div>
                        </div>

                        <div className="flex w-full items-center gap-[10px]">
                          <div className="font-bold ">
                            <h1>Total Slot : </h1>
                            <h1>Product Description :</h1>
                            <h1>Category :</h1>
                          </div>
                          <div>
                            <h1>{eachData?.total_slots}</h1>
                            <h1>{eachData?.description}</h1>
                            <h1>{eachData?.category}</h1>
                          </div>
                        </div>
                      </div>
                    </div>
                    ;
                  </>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Products;
