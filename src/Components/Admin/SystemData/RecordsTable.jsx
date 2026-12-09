import Badge from '../../Decision/Dashboard/Badge'
import Button from '../../Decision/Dashboard/Button'
import { RECORD_STATUS } from '../../../Constants/systemData'
import { formatDate } from '../../../Utils/date'

const columns = [
  { label: 'Record ID', className: 'w-[100px]' },
  { label: 'Data type', className: 'w-[160px]' },
  { label: 'Related road / area', className: '' },
  { label: 'Last updated', className: 'w-[120px]' },
  { label: 'Status', className: 'w-[120px]' },
  { label: 'Actions', className: 'w-[148px]' },
]

const rowButtonClass =
  'h-8 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-secondary transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

export default function RecordsTable({ records, selectedId, onView, onUpdate, onClearFilters }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[780px] table-fixed text-left">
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
          {records.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="border-t border-slate-100 py-16 text-center">
                <p className="text-sm text-slate-500">No records match your search or filters.</p>
                <Button onClick={onClearFilters} className="mt-4">
                  Clear filters
                </Button>
              </td>
            </tr>
          ) : (
            records.map((r) => {
              const status = RECORD_STATUS[r.status]
              return (
                <tr
                  key={r.id}
                  aria-selected={r.id === selectedId}
                  className={`h-[52px] border-t border-slate-100 text-[13px] text-slate-600 ${
                    r.id === selectedId ? 'bg-slate-50' : ''
                  }`}
                >
                  <td className="px-3 text-slate-800">{r.id}</td>
                  <td className="px-3">{r.typeLabel}</td>
                  <td className="px-3">{r.area}</td>
                  <td className="px-3 text-xs text-slate-500">{formatDate(r.updatedAt.slice(0, 10))}</td>
                  <td className="px-3">
                    <Badge tone={status.tone}>{status.label}</Badge>
                  </td>
                  <td className="px-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        aria-label={`View record ${r.id}`}
                        onClick={() => onView(r.id)}
                        className={rowButtonClass}
                      >
                        View
                      </button>
                      <button
                        type="button"
                        aria-label={`Update record ${r.id}`}
                        onClick={() => onUpdate(r.id)}
                        className={rowButtonClass}
                      >
                        Update
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })
          )}
        </tbody>
      </table>
    </div>
  )
}