export default function DataTypeTabs({ tabs, active, onChange }) {
  return (
    <div role="group" aria-label="Data type" className="flex flex-wrap gap-2">
      {tabs.map(({ id, label }) => {
        const isActive = active === id
        return (
          <button
            key={id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(id)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              isActive
                ? 'bg-primary/10 text-primary'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}