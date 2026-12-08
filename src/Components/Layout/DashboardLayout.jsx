import { Outlet } from "react-router-dom";
import Topbar from "./Topbar";
import Sidebar from "./Sidebar";

function DashboardLayout({
  userName,
  userRole,
  userInitials,
  navItems,
  pageTitles,
  dashboardTitle = "Sadat City",
}) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      <Sidebar
        userName={userName}
        userRole={userRole}
        navItems={navItems}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar
          pageTitles={pageTitles}
          dashboardTitle={dashboardTitle}
          userInitials={userInitials}
        />

        <main className="flex-1 p-6 bg-[#F8FAFC]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
