import {
  Activity,
  Clock3,
  Gauge,
  Route,
  TrendingDown,
  TrendingUp,
} from "lucide-react"

function MetricCard({
  label,
  before,
  after,
  unit,
  icon: Icon,
  lowerIsBetter = true,
}) {
  const difference = after - before
  const improved = lowerIsBetter
    ? difference < 0
    : difference > 0

  const percentage =
    before !== 0
      ? Math.round((Math.abs(difference) / before) * 100)
      : 0

  const TrendIcon = improved ? TrendingDown : TrendingUp

  const trendColor =
    difference === 0
      ? "text-slate-500 bg-slate-100"
      : improved
        ? "text-emerald-600 bg-emerald-50"
        : "text-amber-600 bg-amber-50"

  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500">{label}</p>

        <Icon
          size={18}
          className="shrink-0 text-[#25A99A]"
          aria-hidden="true"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-baseline gap-2">
        <span className="text-2xl font-bold text-[#1E2F50]">
          {after}
        </span>

        <span className="text-sm text-slate-500">{unit}</span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-500">
          Before: {before} {unit}
        </span>

        {difference !== 0 && (
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${trendColor}`}
          >
            <TrendIcon size={12} />

            {difference > 0 ? "+" : ""}
            {difference} {unit}
            <span>({percentage}%)</span>
          </span>
        )}

        {difference === 0 && (
          <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-500">
            No change
          </span>
        )}
      </div>
    </div>
  )
}

export default function SimulationResults({ result }) {
  const metrics = result.metrics

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-[#1E2F50]">
            Simulation Results
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Estimated traffic impact after applying the scenario.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7F5] px-3 py-1.5 text-xs font-medium text-[#209789]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#25A99A]" />
          Simulated estimate
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <MetricCard
          label="Congestion Index"
          before={metrics.congestionBefore}
          after={metrics.congestionAfter}
          unit="/100"
          icon={Activity}
        />

        <MetricCard
          label="Average Speed"
          before={metrics.speedBefore}
          after={metrics.speedAfter}
          unit="km/h"
          icon={Gauge}
          lowerIsBetter={false}
        />

        <MetricCard
          label="Travel Time"
          before={metrics.travelTimeBefore}
          after={metrics.travelTimeAfter}
          unit="min"
          icon={Clock3}
        />
      </div>

      <div className="mt-5 flex flex-col gap-4 rounded-xl border border-[#D8EFEB] bg-[#F3FBF9] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#25A99A]">
            <Route size={20} />
          </div>

          <div>
            <p className="text-sm font-semibold text-[#1E2F50]">
              Road Impact
            </p>

            <p className="mt-0.5 text-xs text-slate-500">
              {metrics.affectedRoads} of {metrics.totalRoads} model roads affected
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
            <TrendingDown size={15} />
            {metrics.easedRoads} eased
          </span>

          <span className="h-4 w-px bg-slate-200" />

          <span className="inline-flex items-center gap-1.5 font-medium text-amber-700">
            <TrendingUp size={15} />
            {metrics.busierRoads} busier
          </span>
        </div>
      </div>

      <p className="mt-4 text-xs leading-5 text-slate-400">
        Results are simulated estimates based on mock data. No traffic
        changes are applied automatically.
      </p>
    </section>
  )
}