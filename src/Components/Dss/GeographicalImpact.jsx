
const impactStyles = {
  eased: {
    label: "Eased",
    color: "bg-emerald-100 text-emerald-700",
    bar: "bg-emerald-500",
  },
  busier: {
    label: "Busier",
    color: "bg-amber-100 text-amber-700",
    bar: "bg-amber-500",
  },
  unchanged: {
    label: "Not affected",
    color: "bg-slate-100 text-slate-500",
    bar: "bg-slate-300",
  },
}

export default function GeographicalImpact({ result }) {
  const roads = result.roadImpacts

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="font-semibold text-[#1E2F50]">
          Geographical Impact
        </h2>

        <p className="mt-1 text-xs text-slate-500">
          Roads affected by {result.name}
        </p>
      </div>

      {/* Road impact visualization */}
      <div className="relative mb-5 flex h-52 items-center justify-center overflow-hidden rounded-xl bg-slate-100">
        <div className="absolute inset-0 grid grid-cols-5 grid-rows-4 gap-3 p-3 opacity-60">
          {Array.from({ length: 20 }).map((_, index) => (
            <div
              key={index}
              className="rounded bg-white"
            />
          ))}
        </div>

        <div className="absolute left-[28%] top-0 h-full w-2 -translate-x-1/2 bg-amber-500" />

        <div className="absolute left-[70%] top-0 h-full w-2 -translate-x-1/2 bg-violet-600" />

        <div className="absolute left-[28%] top-1/2 h-1 w-[42%] border-t-2 border-dashed border-violet-600" />

        <div className="absolute left-[28%] top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-violet-600 bg-white" />

        <div className="absolute left-[70%] top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-violet-600 bg-white" />
      </div>

      <div className="mb-4 flex flex-wrap gap-4 text-xs text-slate-500">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-violet-600" />
          Diverted / Receiving
        </span>

        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
          Eased
        </span>

        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          Not affected
        </span>
      </div>

      <div className="space-y-4">
        {roads.map((road) => {
          const style =
            impactStyles[road.impact] || impactStyles.unchanged

          return (
            <div key={road.id}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-slate-700">
                  {road.name}
                </p>

                <span
                  className={`rounded-full px-2 py-1 text-[10px] font-medium ${style.color}`}
                >
                  {style.label}
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span>{road.before}</span>

                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${style.bar}`}
                    style={{
                      width: `${Math.min(100, road.after)}%`,
                    }}
                  />
                </div>

                <span className="font-semibold text-[#1E2F50]">
                  {road.after}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
