import { toISODate } from '../Utils/date'
import { DATA_TYPES } from '../Constants/systemData'

export const PAGE_SIZE = 6

export const SYSTEM_TOTALS = {
  total: 8640,
  roadGis: 1320,
  traffic: 7210,
  lastUpdatedAt: '2026-11-17T09:30:00',
}

const SEED = [
  ['RD-0415', 'road', 'Gamal Abdel Nasser St', '2026-11-17T09:30', 'active'],
  ['TR-2301', 'traffic', 'Saad Ibn Abi Waqqas St', '2026-11-17T08:10', 'active'],
  ['GIS-0108', 'gis', 'Central district', '2026-11-16T16:45', 'active'],
  ['RD-0413', 'road', 'Amr Ibn Al-As St', '2026-11-16T11:20', 'needs_review'],
  ['TR-2300', 'traffic', 'Gamal Abdel Nasser St', '2026-11-15T22:00', 'active'],
  ['CFG-0007', 'config', 'Platform-wide', '2026-11-15T10:05', 'active'],
  ['GIS-0107', 'gis', 'South district', '2026-11-14T14:30', 'active'],
  ['RD-0412', 'road', 'Abdel Moneim Riad St', '2026-11-13T09:15', 'active'],
  ['TR-2299', 'traffic', 'Abdel Moneim Riad St', '2026-11-12T23:40', 'needs_review'],
  ['GIS-0106', 'gis', 'North district', '2026-11-11T13:00', 'active'],
  ['RD-0411', 'road', 'Taha Hussein St', '2026-11-10T15:25', 'active'],
  ['TR-2298', 'traffic', 'Amr Ibn Al-As St', '2026-11-09T21:10', 'active'],
  ['CFG-0006', 'config', 'Platform-wide', '2026-11-08T12:00', 'active'],
  ['GIS-0105', 'gis', 'Industrial Zone', '2026-11-07T10:30', 'needs_review'],
  ['RD-0410', 'road', 'University Rd', '2026-11-06T08:50', 'active'],
  ['TR-2297', 'traffic', 'University Rd', '2026-11-05T19:30', 'active'],
  ['RD-0409', 'road', 'South Ring Rd', '2026-11-04T14:15', 'active'],
  ['GIS-0104', 'gis', 'Citywide', '2026-11-03T09:00', 'active'],
  ['TR-2296', 'traffic', 'South Ring Rd', '2026-11-02T22:20', 'archived'],
  ['CFG-0005', 'config', 'Platform-wide', '2026-10-31T11:45', 'active'],
  ['RD-0408', 'road', 'Industrial Zone Main Rd', '2026-10-30T13:10', 'needs_review'],
  ['TR-2295', 'traffic', 'Industrial Zone Main Rd', '2026-10-28T20:00', 'archived'],
  ['GIS-0103', 'gis', 'Central district', '2026-10-26T10:20', 'active'],
  ['RD-0407', 'road', 'Logistics Ave', '2026-10-24T15:00', 'active'],
  ['TR-2294', 'traffic', 'Logistics Ave', '2026-10-22T18:40', 'archived'],
  ['CFG-0004', 'config', 'Platform-wide', '2026-10-20T09:30', 'archived'],
  ['GIS-0102', 'gis', 'South district', '2026-10-18T12:15', 'active'],
  ['RD-0406', 'road', 'Saad Ibn Abi Waqqas St', '2026-10-16T08:35', 'active'],
  ['TR-2293', 'traffic', 'Taha Hussein St', '2026-10-14T17:50', 'needs_review'],
  ['GIS-0101', 'gis', 'North district', '2026-10-12T11:00', 'archived'],
]

const typeById = Object.fromEntries(DATA_TYPES.map((t) => [t.id, t]))

const records = SEED.map(([id, type, area, updatedAt, status]) => ({
  id,
  type,
  typeLabel: typeById[type].label,
  metadata: typeById[type].metadata,
  area,
  updatedAt,
  status,
}))

const byNewest = (a, b) => (a.updatedAt < b.updatedAt ? 1 : -1)

export function getRecords({
  type = 'all',
  status = 'all',
  search = '',
  dateFrom = '',
  dateTo = '',
  page = 1,
  pageSize = PAGE_SIZE,
} = {}) {
  if (dateFrom && dateTo && dateFrom > dateTo) return { items: [], total: 0 }

  const query = search.trim().toLowerCase()

  const matched = records.filter((r) => {
    const day = r.updatedAt.slice(0, 10)
    return (
      (type === 'all' || r.type === type) &&
      (status === 'all' || r.status === status) &&
      (!dateFrom || day >= dateFrom) &&
      (!dateTo || day <= dateTo) &&
      (!query || r.id.toLowerCase().includes(query) || r.area.toLowerCase().includes(query))
    )
  })

  const start = (page - 1) * pageSize
  return { items: matched.slice(start, start + pageSize), total: matched.length }
}

export const getRecordById = (id) => records.find((r) => r.id === id) ?? null

export function updateRecord(id, { status, area }) {
  const record = getRecordById(id)
  if (!record) return null

  const now = new Date()
  const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`

  Object.assign(record, { status, area: area.trim(), updatedAt: `${toISODate(now)}T${time}` })
  records.sort(byNewest)
  return record
}