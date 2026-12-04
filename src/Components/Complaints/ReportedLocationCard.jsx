import { MapPin, Navigation } from 'lucide-react'

export default function ReportedLocationCard({ location }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-slate-900">
          Reported location
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Location details provided with this complaint.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
          <MapPin size={20} />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-800">
            {location.road}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {location.district}, Sadat City
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-3 rounded-xl border border-dashed border-slate-200 p-4">
        <Navigation size={18} className="mt-0.5 shrink-0 text-slate-400" />
        <div>
          <p className="text-sm font-medium text-slate-700">
            Exact coordinates unavailable
          </p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            A verified geographic location is required before displaying this complaint on the map. GIS integration can provide this information later.
          </p>
        </div>
      </div>
    </section>
  )
}