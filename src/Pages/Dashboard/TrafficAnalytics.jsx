import { useState, useEffect } from "react"
import { Download } from "lucide-react"

import TrafficFilters from "../../Components/Decision/TrafficAnalytics/TrafficFilters"
import TrafficStats from "../../Components/Decision/TrafficAnalytics/TrafficStats"
import CongestionChart from "../../Components/Decision/TrafficAnalytics/CongestionChart"
import PeakTrafficHours from "../../Components/Decision/TrafficAnalytics/PeakTrafficHours"
import DistrictCongestion from "../../Components/Decision/TrafficAnalytics/DistrictCongestion"
import TrafficDistribution from "../../Components/Decision/TrafficAnalytics/TrafficDistribution"
import RoadTrafficTable from "../../Components/Decision/TrafficAnalytics/RoadTrafficTable"

import { getTrafficData } from "../../Data/trafficAnalytics"

export default function TrafficAnalytics() {
  const [now, setNow] = useState(() => new Date())
  const [district, setDistrict] = useState("All districts")

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date())
    }, 60000)

    return () => clearInterval(interval)
  }, [])

  const currentDate = `Today, ${now.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })}`

  const currentTime = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  })

  const trafficData = getTrafficData(district)

  const exportReport = () => {
    const headers = [
      "Road",
      "District",
      "Average Speed",
      "Typical Speed",
      "Difference",
      "Traffic Status",
      "Yesterday",
    ]

    const rows = trafficData.roads.map((road) => [
      road.name,
      road.district,
      road.speed,
      road.typicalSpeed,
      road.difference,
      road.status,
      road.yesterday,
    ])

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n")

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")

    link.href = url
    link.download = `traffic-report-${district
      .toLowerCase()
      .replace(/\s+/g, "-")}.csv`

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-full bg-[#F5F7FB] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1600px] space-y-5">

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1E2F50] sm:text-3xl">
              Traffic analytics
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Understand movement across the city and spot the busiest streets.
            </p>
          </div>

          <button
            onClick={exportReport}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#1E2F50] shadow-sm transition hover:bg-slate-50"
          >
            <Download size={16} />
            Export report
          </button>
        </div>

        <TrafficFilters
          district={district}
          setDistrict={setDistrict}
          currentDate={currentDate}
          currentTime={currentTime}
        />

        <TrafficStats stats={trafficData.stats} />

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[2fr_1fr]">
          <CongestionChart data={trafficData.congestion} />

          <PeakTrafficHours data={trafficData.peakHours} />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DistrictCongestion
            data={trafficData.districtsCongestion}
            currentTime={currentTime}
          />

          <TrafficDistribution data={trafficData.distribution} />
        </div>

        <RoadTrafficTable roads={trafficData.roads} />

      </div>
    </div>
  )
}
