import { CalendarDays, ChevronDown} from "lucide-react"
import { districts } from "../../../Data/trafficAnalytics"

function FilterDropdown({ value, options, onChange }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 pr-10 text-sm font-medium text-slate-800 outline-none transition focus:border-blue-500"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-600"
      />
    </div>
  )
}

export default function TrafficFilters({ district, setDistrict,currentDate,
  currentTime, }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800">
        <CalendarDays size={16} />
        {currentDate}
      </button>

      <FilterDropdown
        value={district}
        options={districts}
        onChange={setDistrict}
      />

      <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-medium text-emerald-700">
        Updated {currentTime}
      </span>
    </div>
  )
}
