import SideNav from "./shared/side-nav";

const Layout = ({ children }) => {
  return (
    <>
      <div className="flex montserat bg-[#f4f6fa]">
        <SideNav className="" />
        {children}
      </div>
    </>
  );
};

export default Layout;
