import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const tick = { fontSize: 11, fill: '#64748b' }
const tooltipStyle = { borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12, boxShadow: 'none' }

function ChartCard({ title, label, children }) {
  return (
    <section className="flex min-w-0 flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-card shadow-sm">
      <div className="flex flex-col gap-1">
        <h2 className="text-base font-semibold text-slate-800">{title}</h2>
        <p className="text-xs leading-[1.45] text-slate-500">Sample data</p>
      </div>
      <div role="img" aria-label={label}>
        <ResponsiveContainer width="100%" height={200}>
          {children}
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export function ResponseTimeChart({ data }) {
  return (
    <ChartCard title="API response time" label="Area chart of sample API response time in milliseconds">
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="apiResponseFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.18} />
            <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0.04} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#e2e8f0" />
        <XAxis dataKey="label" tick={tick} tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis width={36} tick={tick} tickLine={false} axisLine={false} />
        <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v} ms`, 'Response time']} />
        <Area
          type="monotone"
          dataKey="value"
          stroke="var(--color-primary)"
          strokeWidth={2.5}
          fill="url(#apiResponseFill)"
        />
      </AreaChart>
    </ChartCard>
  )
}

export function RequestsChart({ data }) {
  return (
    <ChartCard title="API requests over time" label="Bar chart of sample API requests per day">
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="#e2e8f0" />
        <XAxis dataKey="label" tick={tick} tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis width={36} tick={tick} tickLine={false} axisLine={false} />
        <Tooltip
          cursor={{ fill: '#f1f5f9' }}
          contentStyle={tooltipStyle}
          formatter={(v) => [v, 'Requests']}
        />
        <Bar dataKey="value" fill="var(--color-primary)" radius={[3, 3, 0, 0]} maxBarSize={40} />
      </BarChart>
    </ChartCard>
  )
}