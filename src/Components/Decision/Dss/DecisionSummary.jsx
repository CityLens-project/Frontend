
export default function DecisionSummary({ scenarios }) {
  const bestScenario = scenarios.reduce((best, current) =>
    current.metrics.congestionAfter <
    best.metrics.congestionAfter
      ? current
      : best,
  )

  const busierRoads = bestScenario.roadImpacts.filter(
    (road) => road.impact === "busier",
  )

  const easedRoads = bestScenario.roadImpacts.filter(
    (road) => road.impact === "eased",
  )

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-[#1E2F50]">
            Decision Summary
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Based on simulated scenarios - estimates, not guaranteed outcomes
          </p>
        </div>

        <span className="rounded-full bg--emerald-50 px-3 py-1 text-[10px] font-medium text-emerald-600">
          Simulated estimate
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div>
          <h3 className="mb-3 text-xs font-semibold text-slate-500">
            What the simulation suggests
          </h3>

          <ul className="space-y-2 text-xs leading-relaxed text-slate-600">
            <li>
              • {bestScenario.name} gives the lowest expected
              congestion ({bestScenario.metrics.congestionAfter}/100).
            </li>

            <li>
              • Estimated journey time is{" "}
              {bestScenario.metrics.travelTimeAfter} minutes.
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-semibold text-slate-500">
            Trade-offs to weigh
          </h3>

          <ul className="space-y-2 text-xs leading-relaxed text-slate-600">
            {busierRoads.length > 0 ? (
              busierRoads.map((road) => (
                <li key={road.id}>
                  • {road.name} is expected to become busier
                  ({road.before} → {road.after}).
                </li>
              ))
            ) : (
              <li>• No roads are expected to become busier.</li>
            )}

            {easedRoads.length > 0 && (
              <li>
                • {easedRoads.length} roads are expected to
                experience reduced congestion.
              </li>
            )}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-semibold text-slate-500">
            Keep in mind
          </h3>

          <ul className="space-y-2 text-xs leading-relaxed text-slate-600">
            <li>
              • Results use the selected traffic assumptions.
            </li>

            <li>
              • Incidents, weather, or roadworks can change
              real conditions.
            </li>

            <li>
              • The final decision remains with the decision maker.
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-xs text-emerald-500">
        ✦ Decision support only. No scenario is approved or
        applied automatically.
      </div>
    </section>
  )
}
