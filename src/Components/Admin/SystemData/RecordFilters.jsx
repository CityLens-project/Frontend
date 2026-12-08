import { ChevronDown, Search } from 'lucide-react'

const dateInputClass =
  'h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm text-secondary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'

function SelectBox({ label, value, onChange, children }) {
  return (
    <label className="relative inline-flex h-11 grow items-center rounded-lg border border-slate-200 bg-white text-secondary focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 sm:grow-0">
      <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute left-[18px]" />
      <select
        aria-label={label}
        value={value}
        onChange={onChange}
        className="h-full w-full cursor-pointer appearance-none bg-transparent pl-11 pr-[18px] text-sm font-semibold outline-none"
      >
        {children}
      </select>
    </label>
  )
}

function DateField({ label, ...props }) {
  return (
    <label className="flex items-center gap-2 text-xs text-slate-500">
      {label}
      <input type="date" aria-label={`${label} date`} className={dateInputClass} {...props} />
    </label>
  )
}

export default function RecordFilters({ filters, statuses, onChange }) {
  const invalidRange = filters.from && filters.to && filters.from > filters.to

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex h-11 min-w-full flex-1 items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 sm:min-w-[260px]">
          <Search size={18} className="shrink-0 text-slate-500" aria-hidden="true" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onChange({ search: e.target.value })}
            placeholder="Search by record ID or road"
            aria-label="Search by record ID or road"
            className="min-w-0 flex-1 bg-transparent text-[13px] text-slate-800 outline-none placeholder:text-slate-500"
          />
        </label>

        <SelectBox label="Status" value={filters.status} onChange={(e) => onChange({ status: e.target.value })}>
          <option value="all">All statuses</option>
          {statuses.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </SelectBox>

        <DateField
          label="From"
          value={filters.from}
          max={filters.to || undefined}
          onChange={(e) => onChange({ from: e.target.value })}
        />
        <DateField
          label="To"
          value={filters.to}
          min={filters.from || undefined}
          onChange={(e) => onChange({ to: e.target.value })}
        />
      </div>

      {invalidRange && (
        <p role="alert" className="text-xs text-danger">
          The From date must be on or before the To date.
        </p>
      )}
    </div>
  )
}