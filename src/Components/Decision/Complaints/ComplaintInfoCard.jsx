import { Image as ImageIcon } from 'lucide-react'

function InfoItem({ label, value }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs text-slate-500">{label}</span>
      <span className="text-sm font-medium text-slate-800 break-words">
        {value || 'Not provided'}
      </span>
    </div>
  )
}

export default function ComplaintInfoCard({
  complaint,
  citizenComplaintCount,
}) {
  const attachments = complaint.attachments ?? []

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-slate-900">
          Complaint information
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Details submitted by the citizen.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <InfoItem label="Reference" value={complaint.reference} />
        <InfoItem label="Category" value={complaint.category} />
        <InfoItem label="Reported by" value={complaint.reportedBy.name} />
        <InfoItem label="Citizen reports" value={citizenComplaintCount} />
        <InfoItem label="Email" value={complaint.reportedBy.email} />
        <InfoItem label="Submitted date" value={complaint.submittedAt} />
        <InfoItem label="District" value={complaint.location.district} />
        <InfoItem label="Road" value={complaint.location.road} />
      </div>

      <div className="mt-6 border-t border-slate-100 pt-5">
        <h3 className="mb-2 text-sm font-semibold text-slate-800">
          Description
        </h3>
        <p className="text-sm leading-6 text-slate-600">
          {complaint.description || 'No description provided.'}
        </p>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-5">
        <div className="mb-3 flex items-center gap-2">
          <ImageIcon size={17} className="text-slate-500" />
          <h3 className="text-sm font-semibold text-slate-800">
            Attachments
          </h3>
        </div>

        {attachments.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-7 text-center">
            <ImageIcon size={23} className="mx-auto text-slate-400" />
            <p className="mt-2 text-sm text-slate-500">
              No photos attached
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {attachments.map((attachment) => (
              <div
                key={attachment.id}
                className="overflow-hidden rounded-xl border border-slate-200"
              >
                {attachment.url ? (
                  <img
                    src={attachment.url}
                    alt={attachment.name}
                    className="h-44 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-36 flex-col items-center justify-center bg-slate-50 text-slate-400">
                    <ImageIcon size={26} />
                    <span className="mt-2 text-xs">
                      Image preview unavailable
                    </span>
                  </div>
                )}
                <p className="truncate px-3 py-2 text-xs text-slate-600">
                  {attachment.name}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}