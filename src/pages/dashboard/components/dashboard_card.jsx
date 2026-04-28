import DashboardCardComponent from "./dashboard_card_component";

const DashboardCards = ({ dashboardData, loading }) => {
  return (
    <>
      <div className="grid grid-cols-4 gap-[15px] justify-center bg-[#0a2935] w-full mx-auto items-center gap-[3rem] mt-[2rem] overflow-x-auto no-scrollbar rounded rounded-[20px] px-[2rem] py-[2rem] px-[1rem]">
        <DashboardCardComponent
          title={"Total Users"}
          value={dashboardData?.overview?.total_users}
          loading={loading}
        />
        <DashboardCardComponent
          title={"Total Products"}
          value={dashboardData?.overview?.total_products}
          loading={loading}
        />
        <DashboardCardComponent
          title={"Total Revenue"}
          value={dashboardData?.overview?.total_revenue}
          loading={loading}
        />
        <DashboardCardComponent
          title={"Total Expatriate Requests"}
          value={dashboardData?.overview?.total_expatriate_requests}
          loading={loading}
        />
        <DashboardCardComponent
          title={"Total Farmeely Groups"}
          value={dashboardData?.overview?.total_farmeely_groups}
          loading={loading}
        />

        <DashboardCardComponent
          title={"Pending Farmeely"}
          value={dashboardData?.overview?.pending_farmeely}
          loading={loading}
        />
        <DashboardCardComponent
          title={"Completed Farmeely"}
          value={dashboardData?.overview?.completed_farmeely}
          loading={loading}
        />

        <DashboardCardComponent
          title={"Active Farmeely"}
          value={dashboardData?.overview?.active_farmeely}
          loading={loading}
        />
      </div>
    </>
  );
};
export default DashboardCards;
