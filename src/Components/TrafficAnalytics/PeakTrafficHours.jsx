export default function PeakTrafficHours({ data }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-base font-semibold text-[#1E2F50]">
        Peak traffic hours
      </h3>

      <p className="mt-1 text-xs text-slate-500">
        Busiest and quietest windows today
      </p>

      <div className="mt-5 space-y-4">
        {data.map((item, index) => {
          const statusColor =
            item.level === "Heavy"
              ? "bg-rose-100 text-rose-600"
              : item.level === "Moderate"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-emerald-100 text-emerald-700"

          const barColor =
            item.level === "Heavy"
              ? "bg-rose-500"
              : item.level === "Moderate"
                ? "bg-yellow-500"
                : "bg-emerald-500"

          return (
            <div
              key={item.time}
              className="border-b border-slate-100 pb-3 last:border-0"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-xs text-slate-600">
                  {index === 3 ? "↓" : index + 1}
                </span>

                <div className="flex flex-1 flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1E2F50]">
                    {item.time}
                  </span>

                  <span className="text-xs text-slate-500">
                    Index ≈ {item.index}
                  </span>

                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusColor}`}
                  >
                    {item.level}
                  </span>
                </div>
              </div>

              <div className="ml-9 mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${barColor}`}
                  style={{ width: `${item.index}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
