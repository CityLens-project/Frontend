import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { useLocation } from "react-router-dom";

function Topbar({
  pageTitles = {},
  dashboardTitle = "Sadat City",
  userInitials,
}) {
  const location = useLocation();

  const pageTitle =
    pageTitles[location.pathname] ||
    (location.pathname.includes("/complaints/")
      ? "Complaint Details"
      : "Overview");

  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })
    .format(currentDate)
    .replace(",", " ·");

  return (
    <nav className="relative z-20 flex h-20 w-full items-center justify-between border-b border-gray-200 bg-white px-6 shadow-sm md:px-10 lg:px-14">
      <div className="text-lg font-medium text-[#71829F] md:text-xl">
        {dashboardTitle} / {pageTitle}
      </div>

      <div className="flex items-center gap-4 md:gap-8">
        <div className="hidden items-center justify-center rounded-full bg-[#EAF7F5] px-4 py-2 text-sm font-semibold text-[#25A99A] sm:flex">
          Live city data
        </div>

        <span className="hidden whitespace-nowrap text-base text-[#71829F] md:block lg:text-lg">
          {formattedDate}
        </span>

        <button
          className="text-[#71829F] transition-colors hover:text-[#25A99A]"
          aria-label="Notifications"
        >
          <Bell size={22} strokeWidth={1.7} />
        </button>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF7F5] text-sm font-semibold text-[#25A99A]">
          {userInitials}
        </div>
      </div>
    </nav>
  );
}

export default Topbar;
