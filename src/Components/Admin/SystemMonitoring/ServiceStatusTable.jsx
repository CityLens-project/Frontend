import Badge from '../../Decision/Dashboard/Badge'
import { SERVICE_STATUS } from '../../../Constants/systemMonitoring'
import { formatTime } from '../../../Utils/time'

const columns = ['Service', 'Status', 'Last checked', 'Description']

export default function ServiceStatusTable({ services }) {
  return (
    <section className="flex min-w-0 flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-card shadow-sm">
      <h2 className="text-base font-semibold text-slate-800">Service status</h2>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-left">
          <thead className="text-xs text-slate-500">
            <tr className="h-10">
              {columns.map((c) => (
                <th key={c} scope="col" className="px-3 font-normal">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {services.map((s) => {
              const status = SERVICE_STATUS[s.status]
              return (
                <tr key={s.id} className="h-12 border-t border-slate-100 text-[13px] text-slate-600">
                  <th scope="row" className="px-3 text-left font-normal text-slate-800">
                    {s.name}
                  </th>
                  <td className="px-3">
                    <Badge tone={status.tone}>{status.label}</Badge>
                  </td>
                  <td className="px-3">{formatTime(s.lastCheckedAt)}</td>
                  <td className="px-3">{s.description}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}