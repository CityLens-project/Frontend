import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { recentSystemActivity } from "../../../Data/adminOverview";

function RecentSystemActivity() {
  const navigate = useNavigate();

  const getTypeStyle = (type) => {
    switch (type) {
      case "Complaint":
        return "bg-blue-50 text-blue-700";
      case "Account":
        return "bg-purple-50 text-purple-700";
      case "Data":
        return "bg-orange-50 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Recent System Activity
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Latest activities across the platform
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-100 text-sm text-gray-500">
              <th className="py-3 font-medium">Activity</th>
              <th className="py-3 font-medium">Related User</th>
              <th className="py-3 font-medium">Type</th>
              <th className="py-3 font-medium">Date</th>
              <th className="py-3 font-medium"></th>
            </tr>
          </thead>

          <tbody>
            {recentSystemActivity.map((item) => (
              <tr
                key={item.id}
                onClick={() => navigate(`/admin/activity/${item.id}`)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    navigate(`/admin/activity/${item.id}`);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details: ${item.activity}`}
                className="border-b border-gray-50 last:border-0 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <td className="py-4 pr-4">
                  <span className="text-sm font-medium text-gray-800">
                    {item.activity}
                  </span>
                </td>

                <td className="py-4 pr-4 text-sm text-gray-600">
                  {item.relatedUser}
                </td>

                <td className="py-4 pr-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeStyle(
                      item.type
                    )}`}
                  >
                    {item.type}
                  </span>
                </td>

                <td className="py-4 pr-4 text-sm text-gray-500 whitespace-nowrap">
                  {item.date}
                </td>

                <td className="py-4 text-right">
                  <ArrowUpRight
                    size={17}
                    className="text-gray-400 inline-block"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentSystemActivity;
