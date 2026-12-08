import { useState } from 'react'
import Badge from '../../Decision/Dashboard/Badge'
import Button from '../../Decision/Dashboard/Button'
import { RECORD_STATUS } from '../../../Constants/systemData'
import { formatDate } from '../../../Utils/date'

const inputClass =
  'h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-[13px] text-slate-800 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20'

function Row({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-slate-100 py-2.5 text-[13px] first:border-t-0">
      <dt className="shrink-0 text-slate-500">{label}</dt>
      <dd className="text-right text-slate-800">{children}</dd>
    </div>
  )
}

function EditForm({ record, onSave, onCancel }) {
  const [status, setStatus] = useState(record.status)
  const [area, setArea] = useState(record.area)
  const invalid = area.trim() === ''

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (!invalid) onSave({ status, area })
      }}
      className="flex flex-col gap-4"
    >
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-slate-500">Related road / area</span>
        <input
          type="text"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          aria-invalid={invalid}
          className={inputClass}
        />
        {invalid && (
          <span role="alert" className="text-xs text-danger">
            Road or area is required.
          </span>
        )}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-slate-500">Status</span>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={inputClass}>
          {Object.entries(RECORD_STATUS).map(([id, { label }]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <div className="flex gap-3">
        <Button type="submit" variant="primary" disabled={invalid} className="flex-1">
          Save
        </Button>
        <Button onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  )
}

export default function RecordDetails({ record, editing, onSave, onCancel }) {
  const status = RECORD_STATUS[record.status]

  return (
    <aside
      aria-label="Record details"
      className="flex min-w-0 flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-card shadow-sm"
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-base font-semibold text-slate-800">
          {editing ? 'Update record' : 'Record details'}
        </h2>
        <p className="text-xs leading-[1.45] text-slate-500">
          {editing ? 'Editing' : 'Selected'}: {record.id}
        </p>
      </div>

      {editing ? (
        <EditForm key={record.id} record={record} onSave={onSave} onCancel={onCancel} />
      ) : (
        <dl>
          <Row label="Record ID">{record.id}</Row>
          <Row label="Data type">{record.typeLabel}</Row>
          <Row label="Road / area">{record.area}</Row>
          <Row label="Last updated">{formatDate(record.updatedAt.slice(0, 10))}</Row>
          <Row label="Metadata">{record.metadata}</Row>
          <Row label="Status">
            <Badge tone={status.tone}>{status.label}</Badge>
          </Row>
        </dl>
      )}

      <p className="text-xs leading-[1.45] text-slate-500">
        Admins manage reference data only. AI results and complaints are not editable here.
      </p>
    </aside>
  )
}