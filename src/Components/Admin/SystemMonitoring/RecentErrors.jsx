import Badge from '../../Decision/Dashboard/Badge'
import { SEVERITY } from '../../../Constants/systemMonitoring'

export default function RecentErrors({ errors }) {
  return (
    <section className="flex min-w-0 flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-card shadow-sm">
      <h2 className="text-base font-semibold text-slate-800">Recent errors</h2>

      {errors.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-500">No recent errors.</p>
      ) : (
        <ul>
          {errors.map((e) => {
            const severity = SEVERITY[e.severity]
            return (
              <li
                key={e.id}
                className="flex items-center justify-between gap-3 border-t border-slate-100 py-3 first:border-t-0 first:pt-0"
              >
                <div className="min-w-0">
                  <p className="text-[13px] text-slate-800">{e.description}</p>
                  <p className="text-xs text-slate-500">{e.service}</p>
                </div>
                <Badge tone={severity.tone}>{severity.label}</Badge>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}