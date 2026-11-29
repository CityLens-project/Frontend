import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

export default function TrafficDistribution({ data }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-base font-semibold text-[#1E2F50]">
        Traffic congestion distribution
      </h3>
      <p className="mt-1 text-xs text-slate-500">
        Share of roads in the snapshot by traffic status
      </p>

      <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row">
        <div className="relative h-44 w-44 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="roads"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={0}
              >
                {data.map((item) => (
                  <Cell key={item.name} fill={item.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-[#1E2F50]">
              {data.reduce((sum, item) => sum + item.roads, 0)}
            </span>
            <span className="text-xs text-slate-500">roads</span>
          </div>
        </div>

        <div className="w-full flex-1">
          {data.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3 border-b border-slate-100 py-3 last:border-0"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs font-medium text-[#1E2F50]">
                  {item.name}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xs text-slate-500">
                  {item.roads} {item.roads === 1 ? "road" : "roads"}
                </span>
                <span className="text-xs font-semibold text-[#1E2F50]">
                  {item.percentage}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
