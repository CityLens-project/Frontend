import Badge from '../../Decision/Dashboard/Badge'
import Button from '../../Decision/Dashboard/Button'
import { SEVERITY } from '../../../Constants/systemMonitoring'
import { formatTimestamp } from '../../../Utils/time'

const columns = [
  { label: 'Event ID', className: 'w-[100px]' },
  { label: 'Type', className: 'w-[110px]' },
  { label: 'Description', className: '' },
  { label: 'Severity', className: 'w-[120px]' },
  { label: 'Timestamp', className: 'w-[160px]' },
]

export default function ActivityLogsTable({ logs, onClearFilters }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] table-fixed text-left">
        <thead className="text-xs text-slate-500">
          <tr className="h-10">
            {columns.map(({ label, className }) => (
              <th key={label} scope="col" className={`px-3 font-normal ${className}`}>
                {label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {logs.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="border-t border-slate-100 py-16 text-center">
                <p className="text-sm text-slate-500">No events match your search or filters.</p>
                <Button onClick={onClearFilters} className="mt-4">
                  Clear filters
                </Button>
              </td>
            </tr>
          ) : (
            logs.map((log) => {
              const severity = SEVERITY[log.severity]
              return (
                <tr key={log.id} className="h-12 border-t border-slate-100 text-[13px] text-slate-600">
                  <td className="px-3 text-slate-800">{log.id}</td>
                  <td className="px-3">{log.type}</td>
                  <td className="px-3">{log.description}</td>
                  <td className="px-3">
                    <Badge tone={severity.tone}>{severity.label}</Badge>
                  </td>
                  <td className="px-3">{formatTimestamp(log.timestamp)}</td>
                </tr>
              )
            })
          )}
        </tbody>
      </table>
    </div>
  )
}