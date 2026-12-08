export const DATA_TYPES = [
  { id: 'road', label: 'Road Data', metadata: 'Road ID, location on map' },
  { id: 'gis', label: 'GIS Data', metadata: 'Layer name, coverage area' },
  { id: 'traffic', label: 'Traffic Data', metadata: 'Road ID, time range, vehicle counts' },
  { id: 'config', label: 'System Configuration', metadata: 'Setting key, value' },
]

export const RECORD_STATUS = {
  active: { label: 'Active', tone: 'success' },
  needs_review: { label: 'Needs review', tone: 'warning' },
  archived: { label: 'Archived', tone: 'neutral' },
}