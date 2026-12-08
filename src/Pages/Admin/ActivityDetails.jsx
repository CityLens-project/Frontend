import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  UserRound,
  FileText,
  Activity,
} from "lucide-react";

import { recentSystemActivity } from "../../Data/adminOverview";

function ActivityDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const activity = recentSystemActivity.find(
    (item) => item.id === id
  );

  if (!activity) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
        <h2 className="text-xl font-semibold text-gray-800">
          Activity Not Found
        </h2>

        <p className="text-gray-500 mt-2">
          The requested activity could not be found.
        </p>

        <button
          onClick={() => navigate("/admin/overview")}
          className="mt-5 px-5 py-2 bg-[#166534] text-white rounded-lg hover:bg-[#14532d]"
        >
          Back to Overview
        </button>
      </div>
    );
  }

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
    <div className="space-y-6">
      <div>
        <button
          onClick={() => navigate("/admin/overview")}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 mb-5 transition"
        >
          <ArrowLeft size={17} />
          Back to Overview
        </button>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Activity Details
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              View detailed information about this system activity.
            </p>
          </div>

          <span
            className={`w-fit px-4 py-2 rounded-full text-sm font-medium ${getTypeStyle(
              activity.type
            )}`}
          >
            {activity.type}
          </span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <Activity className="text-[#166534]" size={23} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              {activity.activity}
            </h2>

            <p className="text-sm text-gray-500 mt-2 leading-6">
              {activity.description}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-5">
            <UserRound size={20} className="text-[#166534]" />
            <h3 className="font-semibold text-gray-900">
              Related User
            </h3>
          </div>

          <p className="text-gray-800 font-medium">
            {activity.relatedUser}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-5">
            <CalendarDays size={20} className="text-[#166534]" />
            <h3 className="font-semibold text-gray-900">
              Activity Date
            </h3>
          </div>

          <p className="text-gray-800 font-medium">
            {activity.date}
          </p>

          <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <Clock size={15} />
            {activity.time}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <FileText size={20} className="text-[#166534]" />
          <div>
            <h3 className="font-semibold text-gray-900">
              Detailed Information
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Additional information related to this activity.
            </p>
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {activity.details.map((detail, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 py-4 first:pt-0 last:pb-0"
            >
              <span className="text-sm text-gray-500">
                {detail.label}
              </span>

              <span className="text-sm font-medium text-gray-800">
                {detail.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-start gap-3 bg-gray-50 border border-gray-200 rounded-xl p-4">
        <FileText size={18} className="text-gray-500 mt-0.5" />

        <div>
          <p className="text-sm font-medium text-gray-800">
            Read-only activity record
          </p>
          <p className="text-sm text-gray-500 mt-1">
            This page is for monitoring and reviewing system activity.
            No editing or deletion actions are available.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ActivityDetails;
