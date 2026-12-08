import { RotateCcw, Play } from "lucide-react"

import {
  roads,
  scenarioTypes,
  volumeAssumptions,
} from "../../../Data/dss"

export default function SimulationSetup({
  params,
  onChange,
  onRun,
  onReset,
  isRunning = false,
}) {
  const isClosure = params.scenarioType === "closure"

  const availableRoutes = roads.filter(
    (road) => road.name !== params.affectedRoad,
  )

  const handleChange = (field, value) => {
    onChange({
      ...params,
      [field]: value,
    })
  }

  const startMinutes =
    Number(params.startTime?.split(":")[0]) * 60 +
    Number(params.startTime?.split(":")[1])

  const endMinutes =
    Number(params.endTime?.split(":")[0]) * 60 +
    Number(params.endTime?.split(":")[1])

  const isTimeValid = endMinutes > startMinutes

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[#1E2F50]">
          Simulation Setup
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Configure traffic conditions and run a simulated scenario.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Volume Assumption */}
        <div>
          <label
            htmlFor="volume-assumption"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Volume Assumption
          </label>

          <select
            id="volume-assumption"
            value={params.volumeAssumption}
            onChange={(event) =>
              handleChange("volumeAssumption", event.target.value)
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#25A99A] focus:ring-2 focus:ring-[#25A99A]/15"
          >
            {volumeAssumptions.map((assumption) => (
              <option
                key={assumption.value}
                value={assumption.value}
              >
                {assumption.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="scenario-type"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Scenario Type
          </label>

          <select
            id="scenario-type"
            value={params.scenarioType}
            onChange={(event) =>
              handleChange("scenarioType", event.target.value)
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#25A99A] focus:ring-2 focus:ring-[#25A99A]/15"
          >
            {scenarioTypes.map((scenario) => (
              <option
                key={scenario.value}
                value={scenario.value}
              >
                {scenario.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="affected-road"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Affected Road
          </label>

          <select
            id="affected-road"
            value={params.affectedRoad}
            onChange={(event) => {
              const nextAffectedRoad = event.target.value

              const nextAlternativeRoute =
                params.alternativeRoute === nextAffectedRoad
                  ? roads.find(
                      (road) => road.name !== nextAffectedRoad,
                    )?.name
                  : params.alternativeRoute

              onChange({
                ...params,
                affectedRoad: nextAffectedRoad,
                alternativeRoute: nextAlternativeRoute,
              })
            }}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#25A99A] focus:ring-2 focus:ring-[#25A99A]/15"
          >
            {roads.map((road) => (
              <option key={road.id} value={road.name}>
                {road.name}
              </option>
            ))}
          </select>
        </div>

        {!isClosure && (
          <div>
            <label
              htmlFor="alternative-route"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Alternative Route
            </label>

            <select
              id="alternative-route"
              value={params.alternativeRoute}
              onChange={(event) =>
                handleChange("alternativeRoute", event.target.value)
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#25A99A] focus:ring-2 focus:ring-[#25A99A]/15"
            >
              {availableRoutes.map((road) => (
                <option key={road.id} value={road.name}>
                  {road.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Time Window
          </label>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="start-time"
                className="mb-1.5 block text-xs text-slate-500"
              >
                Start
              </label>

              <select
                id="start-time"
                value={params.startTime}
                onChange={(event) =>
                  handleChange("startTime", event.target.value)
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#25A99A] focus:ring-2 focus:ring-[#25A99A]/15"
              >
                {Array.from({ length: 24 }, (_, hour) => {
                  const time = `${String(hour).padStart(2, "0")}:00`

                  return (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  )
                })}
              </select>
            </div>

            <div>
              <label
                htmlFor="end-time"
                className="mb-1.5 block text-xs text-slate-500"
              >
                End
              </label>

              <select
                id="end-time"
                value={params.endTime}
                onChange={(event) =>
                  handleChange("endTime", event.target.value)
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#25A99A] focus:ring-2 focus:ring-[#25A99A]/15"
              >
                {Array.from({ length: 24 }, (_, hour) => {
                  const time = `${String(hour).padStart(2, "0")}:00`

                  return (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  )
                })}
              </select>
            </div>
          </div>

          {!isTimeValid && (
            <p className="mt-2 text-xs text-red-500">
              End time must be later than start time.
            </p>
          )}
        </div>

        {!isClosure && (
          <div className="md:col-span-2">
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="diversion-percent"
                className="text-sm font-medium text-slate-700"
              >
                Traffic Diversion
              </label>

              <span className="text-sm font-semibold text-[#25A99A]">
                {params.diversionPercent}%
              </span>
            </div>

            <input
              id="diversion-percent"
              type="range"
              min="0"
              max="50"
              step="5"
              value={params.diversionPercent}
              onChange={(event) =>
                handleChange(
                  "diversionPercent",
                  Number(event.target.value),
                )
              }
              className="w-full cursor-pointer accent-[#25A99A]"
            />

            <div className="mt-1 flex justify-between text-xs text-slate-400">
              <span>0%</span>
              <span>50%</span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onReset}
          disabled={isRunning}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RotateCcw size={16} />
          Reset
        </button>

        <button
          type="button"
          onClick={onRun}
          disabled={!isTimeValid || isRunning}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25A99A] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#209789] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Play size={16} />
          {isRunning ? "Running..." : "Run Simulation"}
        </button>
      </div>
    </section>
  )
}