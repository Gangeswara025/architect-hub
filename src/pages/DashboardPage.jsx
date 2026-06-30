import { useNavigate } from 'react-router-dom'
import { LayoutDashboard, FolderOpen, Calculator, FileText, TrendingUp, TrendingDown, Activity } from 'lucide-react'
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, Legend, BarChart, Bar
} from 'recharts'

const monthlyData = [
  { month: 'Jan', estimates: 8, revenue: 12 },
  { month: 'Feb', estimates: 14, revenue: 18 },
  { month: 'Mar', estimates: 11, revenue: 15 },
  { month: 'Apr', estimates: 19, revenue: 24 },
  { month: 'May', estimates: 22, revenue: 30 },
  { month: 'Jun', estimates: 28, revenue: 38 },
  { month: 'Jul', estimates: 25, revenue: 34 },
  { month: 'Aug', estimates: 32, revenue: 44 },
]

const pieData = [
  { name: 'Residential', value: 48, color: '#6366f1' },
  { name: 'Commercial', value: 28, color: '#06b6d4' },
  { name: 'Industrial', value: 14, color: '#10b981' },
  { name: 'Others', value: 10, color: '#f59e0b' },
]

const recentActivity = [
  { id: 1, project: 'Kumar Residence', client: 'Ramesh Kumar', date: '2026-06-20', status: 'Completed', amount: '₹32.4L' },
  { id: 2, project: 'Royal Villa', client: 'Priya Sharma', date: '2026-06-19', status: 'In Progress', amount: '₹48.8L' },
  { id: 3, project: 'Tech Park Office', client: 'InfoSys Ltd', date: '2026-06-18', status: 'Review', amount: '₹1.2Cr' },
  { id: 4, project: 'Green Homes Block-A', client: 'GreenEco Builders', date: '2026-06-17', status: 'Completed', amount: '₹86.5L' },
  { id: 5, project: 'Lakshmi Bhavan', client: 'Senthil Nair', date: '2026-06-15', status: 'Pending', amount: '₹28.1L' },
]

const statusBadge = {
  'Completed': 'badge-success',
  'In Progress': 'badge-info',
  'Review': 'badge-warning',
  'Pending': 'badge-gray',
}

export default function DashboardPage() {
  const navigate = useNavigate()

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Welcome back, Rajesh 👋</h1>
        <p className="page-subtitle">Here's what's happening with your projects today.</p>
      </div>

      {/* Stat Cards */}
      <div className="stat-grid">
        {[
          { icon: FolderOpen, label: 'Total Projects', value: '24', change: '+3 this month', up: true, bg: '#ede9fe', color: '#6366f1' },
          { icon: Calculator, label: 'Estimates Generated', value: '128', change: '+12 this week', up: true, bg: '#cffafe', color: '#06b6d4' },
          { icon: Activity, label: 'Active Clients', value: '42', change: '+5 new clients', up: true, bg: '#d1fae5', color: '#10b981' },
          { icon: TrendingUp, label: 'Revenue Saved', value: '₹4.2L', change: '+₹0.8L this month', up: true, bg: '#fef3c7', color: '#f59e0b' },
        ].map((s, i) => {
          const Icon = s.icon
          return (
            <div key={i} className="stat-card" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="stat-icon" style={{ background: s.bg }}>
                <Icon size={22} color={s.color} />
              </div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className={`stat-change ${s.up ? 'up' : 'down'}`}>
                {s.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {s.change}
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px', marginBottom: '28px' }}>
        {/* Area Chart */}
        <div className="card">
          <div className="card-header">
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Monthly Estimates</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Estimates generated per month</div>
            </div>
            <span className="badge badge-success">↑ 28% this month</span>
          </div>
          <div className="card-body" style={{ paddingTop: 16 }}>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorEst" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.12} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 10, border: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="estimates" stroke="#6366f1" strokeWidth={2.5} fill="url(#colorEst)" name="Estimates" />
                <Area type="monotone" dataKey="revenue" stroke="#06b6d4" strokeWidth={2.5} fill="url(#colorRev)" name="Revenue (L)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="card">
          <div className="card-header">
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Project Distribution</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>By project type</div>
            </div>
          </div>
          <div className="card-body" style={{ paddingTop: 8 }}>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 10, border: 'none' }} />
                <Legend iconType="circle" iconSize={10} formatter={(value) => <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{value}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="card">
        <div className="card-header">
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>Recent Activity</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Latest project updates</div>
          </div>
          <button className="btn btn-sm btn-outline" onClick={() => navigate('/dashboard/projects')}>
            View All
          </button>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Project Name</th>
                <th>Client</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.map(row => (
                <tr key={row.id}>
                  <td style={{ fontWeight: 600 }}>{row.project}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{row.client}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{row.date}</td>
                  <td style={{ fontWeight: 700, color: 'var(--primary)' }}>{row.amount}</td>
                  <td><span className={`badge ${statusBadge[row.status]}`}>{row.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
