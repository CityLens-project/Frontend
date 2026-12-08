export default function ScenarioComparison({ scenarios }) {
  const bestScenario = scenarios.reduce((best, current) =>
    current.metrics.congestionAfter <
    best.metrics.congestionAfter
      ? current
      : best,
  )

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-[#1E2F50]">
            Scenario Comparison
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Estimated outcomes compared with current conditions
          </p>
        </div>

        <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-medium text-emerald-600">
          All simulated
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-left">
          <thead>
            <tr className="border-b border-slate-100 text-[11px] text-slate-400">
              <th className="pb-3 font-medium">Scenario</th>
              <th className="pb-3 font-medium">Congestion</th>
              <th className="pb-3 font-medium">Avg. speed</th>
              <th className="pb-3 font-medium">Journey</th>
              <th className="pb-3 font-medium">Roads busier</th>
            </tr>
          </thead>

          <tbody>
            {scenarios.map((scenario) => {
              const metrics = scenario.metrics
              const isBest = scenario.id === bestScenario.id

              return (
                <tr
                  key={scenario.id}
                  className={`border-b border-slate-100 text-xs ${
                    isBest ? "bg-emerald-50/70" : ""
                  }`}
                >
                  <td className="py-4 pr-3">
                    <p className="font-semibold text-[#1E2F50]">
                      {scenario.name}
                    </p>

                    <p className="mt-1 text-[10px] text-slate-400">
                      {scenario.description}
                    </p>

                    {isBest && (
                      <span className="mt-2 inline-block rounded-full bg-emerald-100 px-2 py-1 text-[9px] font-medium text-emerald-700">
                        Best expected result
                      </span>
                    )}
                  </td>

                  <td className="py-4 text-slate-600">
                    {metrics.congestionAfter}/100
                  </td>

                  <td className="py-4 text-slate-600">
                    {metrics.speedAfter} km/h
                  </td>

                  <td className="py-4 text-slate-600">
                    {metrics.travelTimeAfter} min
                  </td>

                  <td className="py-4 text-slate-600">
                    {metrics.busierRoads}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
