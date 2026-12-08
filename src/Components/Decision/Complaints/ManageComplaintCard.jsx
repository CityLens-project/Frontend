import { useState } from 'react'
import { Save } from 'lucide-react'

import { DEPARTMENTS } from '../../../Data/complaints'

const STATUS_OPTIONS = [
  { value: 'under_review', label: 'Under review' },
  { value: 'assigned', label: 'Assigned' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'resolved', label: 'Resolved' },
]

const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
]

export default function ManageComplaintCard({ complaint, onSave }) {
  const [form, setForm] = useState(() => ({
    status: complaint.status,
    priority: complaint.priority,
    assignedDepartment: complaint.assignedDepartment ?? '',
    plannedInspection: complaint.plannedInspection?.date ?? '',
    citizenUpdate: complaint.citizenUpdate ?? '',
  }))

  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = (name, value) => {
    setForm((current) => ({
      ...current,
      [name]: value,
    }))
    setError('')
    setSuccess(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const requiresDepartment = [
      'assigned',
      'in_progress',
      'resolved',
    ].includes(form.status)

    if (requiresDepartment && !form.assignedDepartment) {
      setError('Please select a department for this complaint.')
      return
    }

    if (
      form.plannedInspection &&
      form.plannedInspection < complaint.submittedAt
    ) {
      setError('Inspection date cannot be earlier than submission date.')
      return
    }

    const updates = {
      status: form.status,
      priority: form.priority,
      assignedDepartment: form.assignedDepartment || null,
      plannedInspection: form.plannedInspection
        ? {
            date: form.plannedInspection,
            team: form.assignedDepartment || null,
          }
        : null,
      citizenUpdate: form.citizenUpdate.trim(),
    }

    const result = onSave(updates)

    if (!result?.success) {
      setError(result?.error || 'Unable to update this complaint.')
      return
    }

    setSuccess(true)
  }

  const inputClass =
    'mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100'

  const labelClass = 'text-xs font-medium text-slate-600'

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-slate-900">
          Manage complaint
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Update the complaint status and administrative details.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className={labelClass} htmlFor="complaint-status">
            Status
          </label>
          <select
            id="complaint-status"
            className={inputClass}
            value={form.status}
            onChange={(event) =>
              handleChange('status', event.target.value)
            }
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="complaint-priority">
            Priority
          </label>
          <select
            id="complaint-priority"
            className={inputClass}
            value={form.priority}
            onChange={(event) =>
              handleChange('priority', event.target.value)
            }
          >
            {PRIORITY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="complaint-department">
            Assigned department
          </label>
          <select
            id="complaint-department"
            className={inputClass}
            value={form.assignedDepartment}
            onChange={(event) =>
              handleChange('assignedDepartment', event.target.value)
            }
          >
            <option value="">Select department</option>
            {DEPARTMENTS.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="inspection-date">
            Planned inspection date
          </label>
          <input
            id="inspection-date"
            type="date"
            min={complaint.submittedAt}
            className={inputClass}
            value={form.plannedInspection}
            onChange={(event) =>
              handleChange('plannedInspection', event.target.value)
            }
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="citizen-update">
            Update for the citizen
          </label>
          <textarea
            id="citizen-update"
            rows={4}
            maxLength={500}
            placeholder="Write an update for the citizen (optional)..."
            className={`${inputClass} resize-y`}
            value={form.citizenUpdate}
            onChange={(event) =>
              handleChange('citizenUpdate', event.target.value)
            }
          />
          <p className="mt-1 text-right text-xs text-slate-400">
            {form.citizenUpdate.length}/500
          </p>
        </div>

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        {success && (
          <p role="status" className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
            Complaint updated successfully. The citizen update is saved as mock data only.
          </p>
        )}

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-medium text-white transition hover:opacity-90"
        >
          <Save size={16} />
          Save changes
        </button>
      </form>
    </section>
  )
}