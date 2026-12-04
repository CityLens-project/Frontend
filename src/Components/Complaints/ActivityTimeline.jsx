import { CheckCircle2, Circle, Clock3 } from 'lucide-react'

function formatDateTime(value) {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}

export default function ActivityTimeline({ events = [] }) {
  const sortedEvents = [...events].sort(
    (a, b) => new Date(b.at) - new Date(a.at),
  )

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <h2 className="text-base font-semibold text-slate-900">
          Activity timeline
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Administrative history of this complaint.
        </p>
      </div>

      {sortedEvents.length === 0 ? (
        <p className="text-sm text-slate-500">
          No activity recorded yet.
        </p>
      ) : (
        <div className="relative">
          {sortedEvents.map((event, index) => (
            <div key={`${event.at}-${index}`} className="relative flex gap-3 pb-6 last:pb-0">
              {index !== sortedEvents.length - 1 && (
                <div className="absolute left-[11px] top-7 h-full w-px bg-slate-200" />
              )}

              <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                {index === 0 ? (
                  <CheckCircle2 size={15} />
                ) : (
                  <Circle size={13} />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-800">
                  {event.label}
                </p>

                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                  <span>{event.actor}</span>
                  <span className="flex items-center gap-1">
                    <Clock3 size={12} />
                    {formatDateTime(event.at)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}