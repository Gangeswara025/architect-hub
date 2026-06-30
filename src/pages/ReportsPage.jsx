import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, BarChart, Bar, AreaChart, Area
} from 'recharts'
import { TrendingUp, Award, MapPin, Calculator } from 'lucide-react'

const monthlyLine = [
  { month: 'Jan', basic: 4, standard: 8, premium: 2 },
  { month: 'Feb', basic: 6, standard: 12, premium: 3 },
  { month: 'Mar', basic: 3, standard: 9, premium: 5 },
  { month: 'Apr', basic: 7, standard: 15, premium: 6 },
  { month: 'May', basic: 5, standard: 18, premium: 4 },
  { month: 'Jun', basic: 8, standard: 22, premium: 7 },
  { month: 'Jul', basic: 6, standard: 20, premium: 9 },
  { month: 'Aug', basic: 9, standard: 25, premium: 11 },
]

const qualityPie = [
  { name: 'Standard (58%)', value: 58, color: '#6366f1' },
  { name: 'Basic (25%)', value: 25, color: '#06b6d4' },
  { name: 'Premium (17%)', value: 17, color: '#f59e0b' },
]

const locationBar = [
  { location: 'Coimbatore', count: 38, revenue: 4.2 },
  { location: 'Erode', count: 22, revenue: 2.1 },
  { location: 'Salem', count: 18, revenue: 1.8 },
  { location: 'Tirupur', count: 16, revenue: 1.4 },
  { location: 'Chennai', count: 14, revenue: 3.6 },
  { location: 'Others', count: 20, revenue: 2.8 },
]

const avgCostData = [
  { month: 'Jan', avg: 28 }, { month: 'Feb', avg: 32 }, { month: 'Mar', avg: 29 },
  { month: 'Apr', avg: 38 }, { month: 'May', avg: 42 }, { month: 'Jun', avg: 45 },
  { month: 'Jul', avg: 41 }, { month: 'Aug', avg: 48 },
]

export default function ReportsPage() {
  const kpis = [
    { icon: Calculator, label: 'Total Estimates', value: '128', sub: '+28 this month', color: '#6366f1', bg: '#ede9fe' },
    { icon: TrendingUp, label: 'Avg Project Cost', value: '₹38.4L', sub: '↑ 12% vs last month', color: '#10b981', bg: '#d1fae5' },
    { icon: Award, label: 'Top Quality Type', value: 'Standard', sub: '58% of all projects', color: '#f59e0b', bg: '#fef3c7' },
    { icon: MapPin, label: 'Most Active City', value: 'Coimbatore', sub: '38 projects estimated', color: '#06b6d4', bg: '#cffafe' },
  ]

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Reports & Analytics</h1>
        <p className="page-subtitle">Detailed insights into your estimation business</p>
      </div>

      {/* KPI Cards */}
      <div className="stat-grid" style={{ marginBottom: 28 }}>
        {kpis.map((k, i) => {
          const Icon = k.icon
          return (
            <div key={i} className="stat-card">
              <div className="stat-icon" style={{ background: k.bg }}>
                <Icon size={22} color={k.color} />
              </div>
              <div className="stat-value">{k.value}</div>
              <div className="stat-label">{k.label}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>{k.sub}</div>
            </div>
          )
        })}
      </div>

      {/* Line Chart: Estimates by Quality */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>Estimates by Quality Type</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Monthly breakdown of Basic, Standard & Premium</div>
          </div>
        </div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={monthlyLine}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }} />
              <Legend iconType="circle" iconSize={10} />
              <Line type="monotone" dataKey="basic" stroke="#06b6d4" strokeWidth={2.5} dot={{ fill: '#06b6d4', r: 4 }} name="Basic" />
              <Line type="monotone" dataKey="standard" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1', r: 4 }} name="Standard" />
              <Line type="monotone" dataKey="premium" stroke="#f59e0b" strokeWidth={2.5} dot={{ fill: '#f59e0b', r: 4 }} name="Premium" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, marginBottom: 24 }}>
        {/* Bar Chart: Location */}
        <div className="card">
          <div className="card-header">
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Projects by Location</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>City-wise project count & revenue</div>
            </div>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={locationBar}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="location" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 10, border: 'none' }} />
                <Legend iconType="circle" iconSize={10} />
                <Bar dataKey="count" fill="#6366f1" radius={[6, 6, 0, 0]} name="Projects" />
                <Bar dataKey="revenue" fill="#06b6d4" radius={[6, 6, 0, 0]} name="Revenue (L)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie: Quality Distribution */}
        <div className="card">
          <div className="card-header">
            <div style={{ fontWeight: 700, fontSize: 16 }}>Quality Distribution</div>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={qualityPie} cx="50%" cy="45%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                  {qualityPie.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 10, border: 'none' }} />
                <Legend iconType="circle" iconSize={10} formatter={v => <span style={{ fontSize: 12 }}>{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Average Cost Trend */}
      <div className="card">
        <div className="card-header">
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>Average Project Cost Trend</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Monthly avg in Lakhs (₹)</div>
          </div>
          <span className="badge badge-success">↑ Growing</span>
        </div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={avgCostData}>
              <defs>
                <linearGradient id="avgGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} unit="L" />
              <Tooltip contentStyle={{ borderRadius: 10, border: 'none' }} formatter={(v) => [`₹${v}L`, 'Avg Cost']} />
              <Area type="monotone" dataKey="avg" stroke="#10b981" strokeWidth={2.5} fill="url(#avgGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
