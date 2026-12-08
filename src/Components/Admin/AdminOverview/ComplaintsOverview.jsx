import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { MessageSquare, CheckCircle2, Clock } from "lucide-react";
import { complaintsOverviewData } from "../../../Data/adminOverview";

const COLORS = ["#EAB308", "#3B82F6", "#22C55E"];

function ComplaintsOverview() {
  const totalComplaints = complaintsOverviewData.reduce(
    (total, item) => total + item.value,
    0
  );

  const pendingComplaints =
    complaintsOverviewData.find(
      (item) => item.name === "Pending Review"
    )?.value || 0;

  const resolvedComplaints =
    complaintsOverviewData.find(
      (item) => item.name === "Resolved"
    )?.value || 0;

  const resolutionRate =
    totalComplaints > 0
      ? ((resolvedComplaints / totalComplaints) * 100).toFixed(1)
      : "0.0";

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 h-full">

      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Complaints Overview
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Overview of complaints by status
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center gap-2 text-gray-500 mb-2">
            <MessageSquare size={17} />
            <span className="text-xs">Total Complaints</span>
          </div>

          <p className="text-2xl font-bold text-gray-900">
            {totalComplaints.toLocaleString()}
          </p>
        </div>

        <div className="bg-amber-50 rounded-xl p-4">
          <div className="flex items-center gap-2 text-amber-700 mb-2">
            <Clock size={17} />
            <span className="text-xs">Pending Review</span>
          </div>

          <p className="text-2xl font-bold text-amber-700">
            {pendingComplaints.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="w-full sm:w-1/2 h-[190px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={complaintsOverviewData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={53}
                outerRadius={78}
                paddingAngle={3}
                stroke="none"
              >
                {complaintsOverviewData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip
                formatter={(value, name) => [
                  value,
                  name,
                ]}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-bold text-gray-900">
              {totalComplaints}
            </span>
            <span className="text-xs text-gray-500">
              Total
            </span>
          </div>
        </div>

        <div className="w-full sm:w-1/2 space-y-4">
          {complaintsOverviewData.map((item, index) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{
                    backgroundColor: COLORS[index % COLORS.length],
                  }}
                />

                <span className="text-sm text-gray-600">
                  {item.name}
                </span>
              </div>

              <span className="text-sm font-semibold text-gray-900">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100 mt-5 pt-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={17} className="text-green-600" />
            <span className="text-sm font-medium text-gray-700">
              Resolution Rate
            </span>
          </div>

          <span className="text-sm font-bold text-green-700">
            {resolutionRate}%
          </span>
        </div>

        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full transition-all"
            style={{ width: `${resolutionRate}%` }}
          />
        </div>

        <p className="text-xs text-gray-500 mt-2">
          {resolvedComplaints} out of {totalComplaints} complaints resolved
        </p>
      </div>
    </div>
  );
}

export default ComplaintsOverview;
