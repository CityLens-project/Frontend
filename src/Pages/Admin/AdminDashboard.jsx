import AdminSummaryCards from "../../Components/Admin/AdminOverview/AdminSummaryCards";
import UserActivityChart from "../../Components/Admin/AdminOverview/UserActivityChart";
import ComplaintsOverview from "../../Components/Admin/AdminOverview/ComplaintsOverview";
import RecentSystemActivity from "../../Components/Admin/AdminOverview/RecentSystemActivity";
import SystemStatus from "../../Components/Admin/AdminOverview/SystemStatus";

function AdminDashboard() {
  const today = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date());

  return (
    <div className="space-y-4">

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#172033]">
            Admin Overview
          </h1>

          <p className="text-sm text-[#71829F] mt-1">
            Overview of platform activity and system status.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm text-[#252B36] shadow-sm">
          Today, {today}
        </div>
      </div>

      <AdminSummaryCards />

      <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-4 items-stretch">
        <UserActivityChart />
        <ComplaintsOverview />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-4 items-stretch">
        <RecentSystemActivity />
        <SystemStatus />
      </div>

    </div>
  );
}

export default AdminDashboard;
