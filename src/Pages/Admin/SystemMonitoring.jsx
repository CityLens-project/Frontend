import { useState } from 'react'

import PageHeading from '../../Components/Decision/Dashboard/PageHeading'
import Pagination from '../../Components/Decision/Dashboard/Pagination'
import ServiceStatusCard from '../../Components/Admin/SystemMonitoring/ServiceStatusCard'
import ServiceStatusTable from '../../Components/Admin/SystemMonitoring/ServiceStatusTable'
import RecentErrors from '../../Components/Admin/SystemMonitoring/RecentErrors'
import { ResponseTimeChart, RequestsChart } from '../../Components/Admin/SystemMonitoring/ApiCharts'
import ActivityLogFilters from '../../Components/Admin/SystemMonitoring/ActivityLogFilters'
import ActivityLogsTable from '../../Components/Admin/SystemMonitoring/ActivityLogsTable'

import {
  LOG_PAGE_SIZE,
  getApiMetrics,
  getLogs,
  getRecentErrors,
  getServices,
} from '../../Data/systemMonitoring'
import { EVENT_TYPES, SEVERITY } from '../../Constants/systemMonitoring'

const initialFilters = { search: '', type: 'all', severity: 'all', from: '', to: '' }

const severities = Object.entries(SEVERITY).map(([id, { label }]) => ({ id, label }))

export default function SystemMonitoring() {
  const [services] = useState(getServices)
  const [recentErrors] = useState(() => getRecentErrors())
  const [metrics] = useState(getApiMetrics)

  const [filters, setFilters] = useState(initialFilters)
  const [page, setPage] = useState(1)

  const updateFilters = (patch) => {
    setFilters((current) => ({ ...current, ...patch }))
    setPage(1)
  }

  const clearFilters = () => {
    setFilters(initialFilters)
    setPage(1)
  }

  const { items, total } = getLogs({
    search: filters.search,
    type: filters.type,
    severity: filters.severity,
    dateFrom: filters.from,
    dateTo: filters.to,
    page,
  })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <PageHeading
          title="System Monitoring"
          description="Monitor platform services, system health, and operational activity."
        />
        <p className="text-xs text-slate-500">Charts show sample data</p>
      </div>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {services.map((service) => (
          <ServiceStatusCard key={service.id} service={service} />
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <ServiceStatusTable services={services} />
        <RecentErrors errors={recentErrors} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <ResponseTimeChart data={metrics.responseTime} />
        <RequestsChart data={metrics.requests} />
      </div>

      <section className="flex flex-col gap-[18px] rounded-2xl border border-slate-200 bg-white p-card shadow-sm">
        <h2 className="text-base font-semibold text-slate-800">System activity logs</h2>

        <ActivityLogFilters
          filters={filters}
          eventTypes={EVENT_TYPES}
          severities={severities}
          onChange={updateFilters}
        />

        <ActivityLogsTable logs={items} onClearFilters={clearFilters} />

        <Pagination
          page={page}
          pageSize={LOG_PAGE_SIZE}
          total={total}
          onPageChange={setPage}
          itemLabel="events"
        />
      </section>
    </div>
  )
}