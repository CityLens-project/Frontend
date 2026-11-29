const statusStyles = {
  Clear: "bg-emerald-100 text-emerald-700",
  Moderate: "bg-amber-100 text-amber-700",
  Heavy: "bg-rose-100 text-rose-600",
}

const barColors = {
  Clear: "bg-emerald-500",
  Moderate: "bg-amber-500",
  Heavy: "bg-rose-500",
}

export default function RoadTrafficTable({ roads }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-[#1E2F50]">
          Road traffic snapshot
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Current speed compared with each road's typical speed
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500">
              <th className="rounded-l-lg px-3 py-3 font-medium">Road</th>
              <th className="px-3 py-3 font-medium">District</th>
              <th className="px-3 py-3 font-medium">Average speed</th>
              <th className="px-3 py-3 font-medium">Speed vs. typical</th>
              <th className="px-3 py-3 font-medium">Traffic status</th>
              <th className="rounded-r-lg px-3 py-3 font-medium">vs. yesterday</th>
            </tr>
          </thead>

          <tbody>
            {roads.map((road) => (
              <tr
                key={road.name}
                className="border-b border-slate-100 last:border-0"
              >
                <td className="px-3 py-4 text-xs font-medium text-[#1E2F50]">
                  {road.name}
                </td>

                <td className="px-3 py-4 text-xs text-slate-500">
                  {road.district}
                </td>

                <td className="px-3 py-4 text-xs text-[#1E2F50]">
                  {road.speed} km/h
                </td>

                <td className="px-3 py-4">
                  <div className="flex min-w-[190px] items-center gap-3">
                    <div className="relative h-1.5 flex-1 rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${barColors[road.status]}`}
                        style={{ width: `${(road.speed / 50) * 100}%` }}
                      />

                      <div
                        className="absolute top-1/2 h-3 w-0.5 -translate-y-1/2 bg-[#1E2F50]"
                        style={{ left: `${(road.typicalSpeed / 50) * 100}%` }}
                      />
                    </div>

                    <span
                      className={`whitespace-nowrap text-xs ${
                        road.difference < 0
                          ? "text-rose-600"
                          : "text-emerald-600"
                      }`}
                    >
                      {road.difference > 0 ? "+" : ""}
                      {road.difference} km/h
                    </span>
                  </div>
                </td>

                <td className="px-3 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[road.status]}`}
                  >
                    {road.status}
                  </span>
                </td>

                <td className="px-3 py-4 text-xs text-slate-600">
                  {road.yesterday}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
