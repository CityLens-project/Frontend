function ComparisonRow({ label, before, after, unit, maxValue }) {
  const beforeWidth = Math.min((before / maxValue) * 100, 100)
  const afterWidth = Math.min((after / maxValue) * 100, 100)

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium text-slate-700">
          {label}
        </p>

        <div className="flex items-center gap-3 text-xs">
          <span className="text-slate-500">
            Before: <strong className="text-[#1E2F50]">{before}</strong>
            {unit}
          </span>

          <span className="text-[#209789]">
            After: <strong>{after}</strong>
            {unit}
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-[#3985FF] transition-all duration-500"
            style={{ width: `${beforeWidth}%` }}
          />
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-[#25A99A] transition-all duration-500"
            style={{ width: `${afterWidth}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export default function BeforeAfterBars({ metrics }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-[#1E2F50]">
            Before vs. After
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Comparison of key traffic indicators.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7F5] px-3 py-1.5 text-xs font-medium text-[#209789]">
          Simulated
        </span>
      </div>

      <div className="mt-7 space-y-7">
        <ComparisonRow
          label="Congestion Index"
          before={metrics.congestionBefore}
          after={metrics.congestionAfter}
          unit="/100"
          maxValue={100}
        />

        <ComparisonRow
          label="Average Speed"
          before={metrics.speedBefore}
          after={metrics.speedAfter}
          unit=" km/h"
          maxValue={100}
        />

        <ComparisonRow
          label="Travel Time"
          before={metrics.travelTimeBefore}
          after={metrics.travelTimeAfter}
          unit=" min"
          maxValue={60}
        />
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3985FF]" />
          <span className="text-xs text-slate-500">
            Current · actual
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#25A99A]" />
          <span className="text-xs text-slate-500">
            After · simulated
          </span>
        </div>
      </div>
    </section>
  )
}