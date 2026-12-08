import {
  Gauge,
  CarFront,
  Route,
  Activity,
} from "lucide-react"

const icons = {
  speed: CarFront,
  congestion: Gauge,
  vehicles: Activity,
  journey: Route,
}

const iconColors = {
  blue: "text-blue-500",
  orange: "text-orange-500",
  indigo: "text-indigo-500",
  green: "text-emerald-500",
}

export default function TrafficStats({ stats }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = icons[stat.icon]

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">{stat.title}</p>
              <Icon size={18} className={iconColors[stat.color]} />
            </div>

            <h2 className="mt-3 text-2xl font-bold text-[#1E2F50] sm:text-3xl">
              {stat.value}
            </h2>

            <p
              className={`mt-2 text-xs ${
                stat.icon === "speed"
                  ? "text-emerald-600"
                  : "text-slate-500"
              }`}
            >
              {stat.description}
            </p>
          </div>
        )
      })}
    </div>
  )
}
