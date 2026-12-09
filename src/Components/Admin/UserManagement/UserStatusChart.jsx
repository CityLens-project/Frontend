import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { userStatusData } from "../../../Data/userManagement";

const COLORS = ["#22C55E", "#9CA3AF"];

function UserStatusChart() {
  const totalUsers = userStatusData.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-base font-semibold text-gray-900">
        Account Status Distribution
      </h2>

      <p className="text-sm text-gray-500 mt-1">
        Active and inactive citizen accounts
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
        <div className="relative w-full sm:w-1/2 h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={userStatusData}
                dataKey="value"
                nameKey="name"
                innerRadius={53}
                outerRadius={78}
                paddingAngle={3}
                stroke="none"
              >
                {userStatusData.map((item, index) => (
                  <Cell
                    key={item.name}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-bold text-gray-900">
              {totalUsers.toLocaleString()}
            </span>
            <span className="text-xs text-gray-500">
              Total Users
            </span>
          </div>
        </div>

        <div className="w-full sm:w-1/2 space-y-4">
          {userStatusData.map((item, index) => {
            const percentage = (
              (item.value / totalUsers) *
              100
            ).toFixed(1);

            return (
              <div key={item.name}>
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: COLORS[index] }}
                    />
                    <span className="text-sm text-gray-600">
                      {item.name}
                    </span>
                  </div>

                  <span className="text-sm font-semibold text-gray-800">
                    {item.value.toLocaleString()}
                  </span>
                </div>

                <p className="text-xs text-gray-400 ml-5">
                  {percentage}% of users
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default UserStatusChart;
