import { useState } from 'react'

import PageHeading from '../../Components/Decision/Dashboard/PageHeading'
import StatCard from '../../Components/Decision/Dashboard/StatCard'
import Pagination from '../../Components/Decision/Dashboard/Pagination'
import DataTypeTabs from '../../Components/Admin/SystemData/DataTypeTabs'
import RecordFilters from '../../Components/Admin/SystemData/RecordFilters'
import RecordsTable from '../../Components/Admin/SystemData/RecordsTable'
import RecordDetails from '../../Components/Admin/SystemData/RecordDetails'

import {
  PAGE_SIZE,
  SYSTEM_TOTALS,
  getRecordById,
  getRecords,
  updateRecord,
} from '../../Data/systemData'
import { DATA_TYPES, RECORD_STATUS } from '../../Constants/systemData'
import { formatDate } from '../../Utils/date'
import { formatTime } from '../../Utils/time'

const initialFilters = { type: 'all', search: '', status: 'all', from: '', to: '' }

const tabs = [{ id: 'all', label: 'All' }, ...DATA_TYPES]
const statuses = Object.entries(RECORD_STATUS).map(([id, { label }]) => ({ id, label }))

const number = (n) => n.toLocaleString('en-US')

export default function SystemData() {
  const [filters, setFilters] = useState(initialFilters)
  const [page, setPage] = useState(1)
  const [selectedId, setSelectedId] = useState(() => getRecords().items[0].id)
  const [editing, setEditing] = useState(false)

  const updateFilters = (patch) => {
    setFilters((current) => ({ ...current, ...patch }))
    setPage(1)
  }

  const clearFilters = () => {
    setFilters(initialFilters)
    setPage(1)
  }

  const { items, total } = getRecords({
    type: filters.type,
    status: filters.status,
    search: filters.search,
    dateFrom: filters.from,
    dateTo: filters.to,
    page,
  })

  const selected = getRecordById(selectedId)

  const handleView = (id) => {
    setSelectedId(id)
    setEditing(false)
  }

  const handleUpdate = (id) => {
    setSelectedId(id)
    setEditing(true)
  }

  const handleSave = (updates) => {
    updateRecord(selectedId, updates)
    setEditing(false)
  }

  const stats = [
    { label: 'Total data records', value: number(SYSTEM_TOTALS.total), context: 'Across all categories' },
    { label: 'Road & GIS data', value: number(SYSTEM_TOTALS.roadGis), context: 'Roads, locations, map layers' },
    { label: 'Traffic data', value: number(SYSTEM_TOTALS.traffic), context: 'Historical records' },
    {
      label: 'Last data update',
      value: formatTime(SYSTEM_TOTALS.lastUpdatedAt),
      context: formatDate(SYSTEM_TOTALS.lastUpdatedAt.slice(0, 10)),
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="System Data Management"
        description="View and manage the platform’s stored data records."
      />

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <div className="flex flex-col gap-4">
        <DataTypeTabs tabs={tabs} active={filters.type} onChange={(type) => updateFilters({ type })} />
        <RecordFilters filters={filters} statuses={statuses} onChange={updateFilters} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-start">
        <section className="flex min-w-0 flex-col gap-[18px] rounded-2xl border border-slate-200 bg-white p-card shadow-sm">
          <RecordsTable
            records={items}
            selectedId={selectedId}
            onView={handleView}
            onUpdate={handleUpdate}
            onClearFilters={clearFilters}
          />

          <Pagination
            page={page}
            pageSize={PAGE_SIZE}
            total={total}
            onPageChange={setPage}
            itemLabel="records"
          />
        </section>

        <RecordDetails
          record={selected}
          editing={editing}
          onSave={handleSave}
          onCancel={() => setEditing(false)}
        />
      </div>
    </div>
  )
}