import Badge from '../../Decision/Dashboard/Badge'
import { SERVICE_STATUS } from '../../../Constants/systemMonitoring'
import { formatTime } from '../../../Utils/time'

export default function ServiceStatusCard({ service }) {
  const status = SERVICE_STATUS[service.status]

  return (
    <article className="flex flex-col items-start gap-3 rounded-2xl border border-slate-200 bg-white p-card shadow-sm">
      <h3 className="text-[13px] text-slate-500">{service.name}</h3>
      <Badge tone={status.tone}>{status.label}</Badge>
      <p className="text-xs leading-[1.45] text-slate-500">
        {service.summary ?? `Checked ${formatTime(service.lastCheckedAt)} ago`}
      </p>
    </article>
  )
}