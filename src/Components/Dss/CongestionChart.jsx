import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

export default function CongestionChart({ data }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-[#1E2F50]">
            Congestion: Before vs. After
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Traffic congestion trend throughout the selected time window.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7F5] px-3 py-1.5 text-xs font-medium text-[#209789]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#25A99A]" />
          Simulated
        </span>
      </div>

      <div className="mt-6 h-[360px] w-full sm:h-[420px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 15,
              right: 20,
              left: 5,
              bottom: 10,
            }}
          >
            <CartesianGrid
              stroke="#E9EEF5"
              strokeDasharray="3 3"
              vertical={false}
            />

            <ReferenceArea
              x1={data?.[0]?.time}
              x2={data?.[data.length - 1]?.time}
              fill="#25A99A"
              fillOpacity={0.035}
            />

           <XAxis
  dataKey="time"
  tickLine={false}
  axisLine={false}
  tick={{ fill: "#71829F", fontSize: 13 }}
  tickMargin={14}
  interval={0}
/>

           <YAxis
  domain={[0, 100]}
  ticks={[0, 20, 40, 60, 80, 100]}
  tickLine={false}
  axisLine={false}
  tick={{ fill: "#71829F", fontSize: 13 }}
  tickMargin={10}
  width={45}
/>

            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #E2E8F0",
                boxShadow: "0 4px 16px rgba(15, 23, 42, 0.08)",
                fontSize: "12px",
              }}
              labelStyle={{
                color: "#1E2F50",
                fontWeight: 600,
                marginBottom: "6px",
              }}
              formatter={(value, name) => [
                `${value}/100`,
                name === "before" ? "Before · actual" : "After · simulated",
              ]}
            />

            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              iconSize={8}
              wrapperStyle={{
                fontSize: "12px",
                paddingBottom: "20px",
              }}
              formatter={(value) =>
                value === "before"
                  ? "Before · actual"
                  : "After · simulated"
              }
            />

            <Line
              type="monotone"
              dataKey="before"
              name="before"
              stroke="#3985FF"
              strokeWidth={2.5}
              dot={false}
              activeDot={{
                r: 5,
                strokeWidth: 0,
              }}
            />

            <Line
              type="monotone"
              dataKey="after"
              name="after"
              stroke="#25A99A"
              strokeWidth={2.5}
              strokeDasharray="5 5"
              dot={false}
              activeDot={{
                r: 5,
                strokeWidth: 0,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-[#25A99A]" />

        <p className="text-xs leading-5 text-slate-500">
          The green dotted line represents the estimated congestion
          after the selected scenario.
        </p>
      </div>
    </section>
  )
}