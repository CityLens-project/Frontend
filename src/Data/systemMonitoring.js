export const LOG_PAGE_SIZE = 5
const SERVICES = [
  { id: 'api', name: 'Backend API', status: 'operational', minutesAgo: 1, description: 'Responding normally' },
  { id: 'database', name: 'Database', status: 'operational', minutesAgo: 1, description: 'Connections stable' },
  {
    id: 'ai',
    name: 'AI Services',
    status: 'warning',
    minutesAgo: 2,
    description: 'Processing delays',
    summary: 'Slow processing queue',
  },
  { id: 'storage', name: 'Media Storage', status: 'operational', minutesAgo: 2, description: 'Uploads available' },
]

export function getServices() {
  const now = Date.now()
  return SERVICES.map(({ minutesAgo, ...service }) => ({
    ...service,
    lastCheckedAt: new Date(now - minutesAgo * 60000).toISOString(),
  }))
}

const TYPE_TO_SERVICE = { AI: 'ai', Storage: 'storage', API: 'api', Database: 'database' }

const allLogs = [
  ['E-3091', 'AI', 'Video processing timeout', 'error', '2026-11-17T09:20:00'],
  ['E-3090', 'Storage', 'Image upload retried', 'warning', '2026-11-17T08:55:00'],
  ['E-3089', 'API', 'Health check passed', 'info', '2026-11-17T08:40:00'],
  ['E-3088', 'Database', 'Backup completed', 'info', '2026-11-17T03:00:00'],
  ['E-3087', 'API', 'Rate limit threshold reached', 'warning', '2026-11-16T22:15:00'],
  ['E-3086', 'AI', 'Image classification completed', 'info', '2026-11-16T18:30:00'],
  ['E-3085', 'Database', 'Slow query detected', 'warning', '2026-11-16T14:05:00'],
  ['E-3084', 'Storage', 'Media cleanup completed', 'info', '2026-11-16T02:00:00'],
  ['E-3083', 'API', 'Request timeout on reports endpoint', 'error', '2026-11-15T19:45:00'],
  ['E-3082', 'AI', 'Processing queue delayed', 'warning', '2026-11-15T11:10:00'],
  ['E-3081', 'Database', 'Connection pool restored', 'info', '2026-11-15T07:30:00'],
  ['E-3080', 'Storage', 'Storage usage check passed', 'info', '2026-11-14T23:00:00'],
].map(([id, type, description, severity, timestamp]) => ({ id, type, description, severity, timestamp }))

export function getLogs({
  search = '',
  type = 'all',
  severity = 'all',
  dateFrom = '',
  dateTo = '',
  page = 1,
  pageSize = LOG_PAGE_SIZE,
} = {}) {
  if (dateFrom && dateTo && dateFrom > dateTo) return { items: [], total: 0 }

  const query = search.trim().toLowerCase()

  const matched = allLogs.filter((log) => {
    const day = log.timestamp.slice(0, 10)
    return (
      (type === 'all' || log.type === type) &&
      (severity === 'all' || log.severity === severity) &&
      (!dateFrom || day >= dateFrom) &&
      (!dateTo || day <= dateTo) &&
      (!query ||
        log.id.toLowerCase().includes(query) ||
        log.type.toLowerCase().includes(query) ||
        log.description.toLowerCase().includes(query))
    )
  })

  const start = (page - 1) * pageSize
  return { items: matched.slice(start, start + pageSize), total: matched.length }
}

export function getRecentErrors(limit = 2) {
  return allLogs
    .filter((log) => log.severity !== 'info')
    .slice(0, limit)
    .map((log) => ({
      id: log.id,
      description: log.description,
      severity: log.severity,
      service: SERVICES.find((s) => s.id === TYPE_TO_SERVICE[log.type]).name,
    }))
}

export function getApiMetrics() {
  return {
    responseTime: [
      ['06:00', 182], ['07:00', 176], ['08:00', 190], ['09:00', 210],
      ['10:00', 186], ['11:00', 172], ['12:00', 201], ['13:00', 224],
    ].map(([label, value]) => ({ label, value })),
    requests: [
      ['Mon', 1240], ['Tue', 1580], ['Wed', 1310], ['Thu', 1820],
      ['Fri', 1420], ['Sat', 1690], ['Sun', 1330],
    ].map(([label, value]) => ({ label, value })),
  }
}