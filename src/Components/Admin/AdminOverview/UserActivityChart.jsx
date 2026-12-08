import { useState } from "react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { userActivityData } from "../../../Data/adminOverview";

function UserActivityChart() {
  const [period, setPeriod] = useState("7");

  const periods = ["7", "30", "90"];

  const data = userActivityData[period];

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm h-full">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-[#172033]">
            User activity
          </h3>

          <p className="text-sm text-[#7B8494] mt-1">
            Active users over time
          </p>
        </div>

        <div className="flex items-center gap-1 bg-[#F1F3F6] rounded-full p-1">
          {periods.map((item) => (
            <button
              key={item}
              onClick={() => setPeriod(item)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                period === item
                  ? "bg-[#EAF1FF] text-[#2864D9]"
                  : "text-[#657184] hover:text-[#172033]"
              }`}
            >
              {item} days
            </button>
          ))}
        </div>
      </div>

      <div className="h-[220px] w-full mt-5">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 5, left: -25, bottom: 0 }}
          >
            <defs>
              <linearGradient id="userActivityGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3979E8" stopOpacity={0.16} />
                <stop offset="100%" stopColor="#3979E8" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="#EEF1F5"
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#8490A1", fontSize: 11 }}
              dy={8}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#8490A1", fontSize: 11 }}
            />

            <Tooltip
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid #E5E7EB",
                fontSize: "12px",
              }}
            />

            <Area
              type="monotone"
              dataKey="users"
              stroke="#2869E8"
              strokeWidth={2.5}
              fill="url(#userActivityGradient)"
              activeDot={{ r: 5, fill: "#2869E8" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default UserActivityChart;
