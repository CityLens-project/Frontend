
import { useState } from "react"
import {
  Download,
  Activity,
  Gauge,
  Clock3,
  Route,
} from "lucide-react"

import SimulationSetup from "../../Components/Decision/Dss/SimulationSetup"
import SimulationResults from "../../Components/Decision/Dss/SimulationResults"
import CongestionChart from "../../Components/Decision/Dss/CongestionChart"
import BeforeAfterBars from "../../Components/Decision/Dss/BeforeAfterBars"
import GeographicalImpact from "../../Components/Decision/Dss/GeographicalImpact"
import ScenarioComparison from "../../Components/Decision/Dss/ScenarioComparison"
import DecisionSummary from "../../Components/Decision/Dss/DecisionSummary"

import {
  initialSimulation,
  simulationDefaults,
  runSimulation,
  resetSimulation,
} from "../../Data/dss"

function SummaryCard({
  label,
  value,
  unit,
  context,
  icon: Icon,
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[13px] text-slate-500">
          {label}
        </h3>

        <Icon
          size={20}
          className="text-[#25A99A]"
          aria-hidden="true"
        />
      </div>

      <p className="mt-4 text-3xl font-bold text-[#1E2F50]">
        {value}

        {unit && (
          <span className="ml-1 text-base font-medium text-slate-500">
            {unit}
          </span>
        )}
      </p>

      <p className="mt-2 text-xs leading-[1.45] text-slate-500">
        {context}
      </p>
    </article>
  )
}

export default function DssSimulation() {
  const [params, setParams] = useState({
    ...simulationDefaults,
  })

  const [result, setResult] = useState(initialSimulation)

  const [scenarioNumber, setScenarioNumber] = useState(2)

  const handleRunSimulation = () => {
    const nextResult = runSimulation(
      params,
      scenarioNumber,
    )

    setResult(nextResult)

    setScenarioNumber((current) => current + 1)
  }

  const handleReset = () => {
    const resetData = resetSimulation()

    setParams(resetData.params)
    setResult(resetData.result)
    setScenarioNumber(2)
  }

  const handleExport = () => {
    const metrics = result.metrics

    const rows = [
      ["Simulation Summary"],
      ["Scenario", result.name],
      ["Status", "Simulated"],
      [],
      ["Metric", "Before", "After", "Unit"],
      [
        "Congestion Index",
        metrics.congestionBefore,
        metrics.congestionAfter,
        "/100",
      ],
      [
        "Average Speed",
        metrics.speedBefore,
        metrics.speedAfter,
        "km/h",
      ],
      [
        "Travel Time",
        metrics.travelTimeBefore,
        metrics.travelTimeAfter,
        "min",
      ],
      [],
      ["Road Impact"],
      ["Affected Roads", metrics.affectedRoads],
      ["Total Model Roads", metrics.totalRoads],
      ["Eased Roads", metrics.easedRoads],
      ["Busier Roads", metrics.busierRoads],
      [],
      [
        "Road",
        "Before Congestion",
        "After Congestion",
        "Impact",
      ],
      ...result.roadImpacts.map((road) => [
        road.name,
        road.before,
        road.after,
        road.impact,
      ]),
    ]

    const csvContent = rows
      .map((row) =>
        row
          .map((cell) => {
            const value = String(cell ?? "")

            return `"${value.replace(/"/g, '""')}"`
          })
          .join(","),
      )
      .join("\n")

    const blob = new Blob(
      ["\uFEFF", csvContent],
      {
        type: "text/csv;charset=utf-8;",
      },
    )

    const url = URL.createObjectURL(blob)

    const link = document.createElement("a")

    link.href = url

    link.download = `${result.name
      .replace(/\s+/g, "-")
      .toLowerCase()}-summary.csv`

    document.body.appendChild(link)

    link.click()

    link.remove()

    URL.revokeObjectURL(url)
  }

  const metrics = result.metrics

  const comparisonScenarios = [
    {
      ...initialSimulation,
      name: "Scenario A",
      description: "Road closure - Saad Ibn Abi Waqqas",
    },
    {
      ...runSimulation(
        {
          ...params,
          scenarioType: "rerouting",
        },
        2,
      ),
      name: "Scenario B",
      description: "Traffic rerouting",
    },
    {
      ...runSimulation(
        {
          ...params,
          scenarioType: "closure",
        },
        3,
      ),
      name: "Scenario C",
      description: "Road closure",
    },
  ]

  return (
    <main className="min-h-full bg-[#F5F7FB] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1600px] space-y-5">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#1E2F50]">
              DSS &amp; Simulation
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Explore traffic scenarios and estimate their
              impact before making decisions.
            </p>
          </div>

          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition hover:bg-slate-50"
          >
            <Download size={17} />
            Export Summary
          </button>
        </div>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            label="Current Congestion"
            value={metrics.congestionBefore}
            unit="/100"
            context="Current traffic baseline"
            icon={Activity}
          />

          <SummaryCard
            label="Average Speed"
            value={metrics.speedBefore}
            unit="km/h"
            context="Current average speed"
            icon={Gauge}
          />

          <SummaryCard
            label="Travel Time"
            value={metrics.travelTimeBefore}
            unit="min"
            context="Current estimated journey"
            icon={Clock3}
          />

          <SummaryCard
            label="Affected Roads"
            value={metrics.affectedRoads}
            unit={`/ ${metrics.totalRoads}`}
            context="Roads impacted by this scenario"
            icon={Route}
          />
        </section>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <SimulationSetup
            params={params}
            onChange={setParams}
            onRun={handleRunSimulation}
            onReset={handleReset}
          />

          <SimulationResults
            result={result}
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">
          <CongestionChart
            data={result.chartData}
          />

          <BeforeAfterBars
            metrics={metrics}
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-2">
          <GeographicalImpact
            result={result}
          />

          <ScenarioComparison
            scenarios={comparisonScenarios}
          />
        </div>

        <DecisionSummary
          scenarios={comparisonScenarios}
        />

      </div>
    </main>
  )
}
