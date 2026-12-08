import { useNavigate } from 'react-router-dom'

import Badge from '../Dashboard/Badge'
import { ComplaintStatus } from '../../../Constants/complaintStatus'
import { formatDate } from '../../../Utils/date'

const columns = [
  { label: 'Reference', className: 'w-[100px]' },
  { label: 'Complaint', className: '' },
  { label: 'Location', className: 'w-[172px]' },
  { label: 'Submitted', className: 'w-[110px]' },
  { label: 'Status', className: 'w-[134px]' },
]

export default function ComplaintsTable({ complaints }) {
  const navigate = useNavigate()

  const openComplaint = (id) => {
    navigate(`/dashboard/complaints/${id}`)
  }

  const handleRowKeyDown = (event, id) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openComplaint(id)
    }
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[820px] table-fixed text-left">
        <thead className="bg-slate-50 text-xs text-slate-500">
          <tr className="h-10">
            {columns.map(({ label, className }) => (
              <th
                key={label}
                scope="col"
                className={`px-3 font-normal ${className}`}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {complaints.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="py-16 text-center text-sm text-slate-500"
              >
                No complaints match your filters.
              </td>
            </tr>
          ) : (
            complaints.map((complaint) => {
              const status = ComplaintStatus[complaint.status]

              return (
                <tr
                  key={complaint.id}
                  role="link"
                  tabIndex={0}
                  aria-label={`View complaint ${complaint.reference}`}
                  onClick={() => openComplaint(complaint.id)}
                  onKeyDown={(event) =>
                    handleRowKeyDown(event, complaint.id)
                  }
                  className="h-[76px] cursor-pointer transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                >
                  <td className="px-3 text-xs font-medium text-primary">
                    {complaint.reference}
                  </td>

                  <td className="px-3 text-[13px] font-medium text-slate-800">
                    {complaint.title}
                  </td>

                  <td className="px-3 text-xs leading-[1.45] text-slate-500">
                    {complaint.location.road} · {complaint.location.district}
                  </td>

                  <td className="px-3 text-xs text-slate-500">
                    {formatDate(complaint.submittedAt)}
                  </td>

                  <td className="px-3">
                    <Badge tone={status.tone}>
                      {status.label}
                    </Badge>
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