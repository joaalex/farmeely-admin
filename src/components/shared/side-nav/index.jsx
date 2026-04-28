import { shortFarmeelyIcon, signoutIcon } from "../../../assets/icons";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { sideNavDatas } from "../../../utils/static-datas/side-nav-datas";
import { loginPathName } from "../../../routers/pathName";

const SideNav = () => {
    const navigate = useNavigate();
//   const [active, setActive] = useState(0);


  const [showMerchantChildren, setShowMerchantChildren] = useState(() => {
    const saved = sessionStorage.getItem("showMerchant");
    return saved ? JSON.parse(saved) : true;
  });
  const [showManageUserChildren, setShowManageUserChildren] = useState(() => {
    const saved = sessionStorage.getItem("showManageUser");
    return saved ? JSON.parse(saved) : true;
  });


  useEffect(() => {
    sessionStorage.setItem(
      "showMerchant",
      JSON.stringify(showMerchantChildren)
    );
    sessionStorage.setItem(
      "showManageUser",
      JSON.stringify(showManageUserChildren)
    );
  }, [showMerchantChildren, showManageUserChildren]);

  return (
    <>
      <div className="relative min-w-[13.5rem] max-h-screen bg-[#0a2935] ">
        <div className=" h-screen ">
          <Link to={"/"}>
            <div className="flex w-[2rem] mx-auto justify-center items-center pt-[2.5rem] pb-[4rem] ">
              <img src={shortFarmeelyIcon} alt="farmeely logo" />
            </div>
          </Link>
          <div className="flex flex-col justify-between h-[80%] ">
            <div className="">
              {sideNavDatas.map((sideNavData, i) => {
                return (
                  <>
                    {sideNavData.name === "Merchants" ||
                    sideNavData.name === "Manage Users" ? (
                      <div
                        key={i}
                        onClick={() => {
                          sideNavData.name === "Merchants"
                            ? setShowMerchantChildren(
                                (showMerchantChildren) => !showMerchantChildren
                              )
                            : sideNavData.name === "Manage Users" &&
                              setShowManageUserChildren(
                                (showManageUserChildren) =>
                                  !showManageUserChildren
                              );
                        }}
                        className="flex justify-start cursor-pointer hover:bg-[#f6f4ff] pl-[3rem] group hover:text-[#0d1329] items-center gap-4 py-[1rem] max-w-[90%] rounded-tr-lg rounded-br-lg  my-[.5rem]"
                      >
                        <img
                          className="group-hover:text-[#0d1329]"
                          src={sideNavData.icon}
                          alt="icon"
                        />
                        <h1
                          className={`text-[14px] text-[#d9d9d9] leading-[18px]  group-hover:font-[600] group-hover:text-[#0d1329] `}
                        >
                          {sideNavData.name}
                        </h1>
                      </div>
                    ) : (
                      <NavLink to={sideNavData.url} end={sideNavData?.end}>
                        {({ isActive }) => {
                          return (
                            <div
                              key={i}
                              onMouseDown={() => {
                                sideNavData.name === "Merchants" &&
                                  setShowMerchantChildren(
                                    (showMerchantChildren) =>
                                      !showMerchantChildren
                                  );
                              }}
                              // onClick={() => {
                              //   setActive(i);
                              // }}
                              className={`flex justify-start  hover:bg-[#f6f4ff] pl-[3rem] group hover:text-[#0d1329] items-center gap-4 py-[1rem] max-w-[90%] rounded-tr-lg rounded-br-lg  my-[.5rem] ${
                                isActive && "bg-[#f6f4ff] text-[#0d1329]"
                              } ${!sideNavData.icon && "justify-center"} ${
                                (sideNavData.name === "Clusters" ||
                                  sideNavData.name === "All Merchants") &&
                                showMerchantChildren &&
                                "hidden"
                              } ${
                                (sideNavData.name === "Users" ||
                                  sideNavData.name === "Roles") &&
                                showManageUserChildren &&
                                "hidden"
                              } `}
                            >
                              {sideNavData.icon && (
                                <img
                                  className="group-hover:text-[#0d1329]"
                                  src={sideNavData.icon}
                                  alt="icon"
                                />
                              )}

                              <h1
                                key={i}
                                className={`text-[14px] text-[#d9d9d9] leading-[18px]  group-hover:font-[600] group-hover:text-[#0d1329] ${
                                  isActive &&
                                  "bg-[#f6f4ff] !text-[#0d1329] font-[600]"
                                }`}
                              >
                                {sideNavData.name}
                              </h1>
                            </div>
                          );
                        }}
                      </NavLink>
                    )}
                  </>
                );
              })}
            </div>

            <div className="">
              <Link to={loginPathName}>
                <div
                  onClick={() => {
                    localStorage.clear();
                    sessionStorage.clear()
                    navigate(loginPathName);
                  }}
                  className="flex justify-start cursor-pointer hover:bg-[#f6f4ff] pl-[3rem] group hover:text-[#0d1329] items-center gap-4 py-[1rem] max-w-[90%] rounded-tr-lg rounded-br-lg   "
                >
                  <img
                    className="group-hover:text-[#0d1329]"
                    src={signoutIcon}
                    alt="icon"
                  />
                  <h1 className="text-[14px] text-[#d9d9d9] leading-[18px]  group-hover:font-[600] group-hover:text-[#0d1329]">
                    {"Sign Out"}
                  </h1>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default SideNav;
