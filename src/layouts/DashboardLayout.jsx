import { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, FolderOpen, Calculator, FileText,
  BarChart3, Settings, LogOut, Bell, Search, Menu, X,
  Building2, ChevronRight
} from 'lucide-react'
import { useApp } from '../App'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: FolderOpen, label: 'Projects', path: '/dashboard/projects' },
  { icon: Calculator, label: 'Estimates', path: '/dashboard/estimates' },
  { icon: FileText, label: 'Quotation', path: '/dashboard/quotation' },
  { icon: BarChart3, label: 'Reports', path: '/dashboard/reports' },
  { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
]

export default function DashboardLayout() {
  const { user, logout, addToast } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchVal, setSearchVal] = useState('')

  const handleLogout = () => {
    logout()
    addToast('success', 'Logged out', 'See you next time!')
    navigate('/')
  }

  const currentPage = navItems.find(n => n.path === location.pathname)?.label || 'Dashboard'

  return (
    <div className="app-layout">
      {/* Sidebar Overlay (mobile) */}
      {sidebarOpen && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99 }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <Building2 size={20} color="white" />
          </div>
          <div>
            <div className="sidebar-logo-text">ArchEstimate <span>AI</span></div>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '1px' }}>v2.1.0</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-title">Main Menu</div>
          {navItems.map(item => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <button
                key={item.path}
                className={`sidebar-link ${isActive ? 'active' : ''}`}
                onClick={() => { navigate(item.path); setSidebarOpen(false) }}
              >
                <Icon size={18} className="link-icon" />
                <span>{item.label}</span>
                {isActive && <ChevronRight size={14} style={{ marginLeft: 'auto', opacity: 0.5 }} />}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div style={{
            background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(6,182,212,0.1))',
            borderRadius: '12px',
            padding: '14px',
            border: '1px solid rgba(99,102,241,0.2)',
            marginBottom: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <div className="avatar" style={{ width: '32px', height: '32px', fontSize: '12px' }}>
                {user.name.charAt(0)}
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'white' }}>{user.name}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>{user.role}</div>
              </div>
            </div>
          </div>
          <button className="sidebar-link" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Top Navbar */}
        <header className="top-navbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              className="btn btn-ghost btn-sm"
              style={{ display: 'none', padding: '8px' }}
              id="menu-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Menu size={20} />
            </button>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text)' }}>{currentPage}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="search-bar" style={{ width: '240px' }}>
              <Search size={16} color="var(--text-muted)" />
              <input
                placeholder="Search anything..."
                value={searchVal}
                onChange={e => setSearchVal(e.target.value)}
              />
            </div>

            <button className="notif-btn" onClick={() => addToast('info', 'Notifications', '3 new updates available')}>
              <Bell size={18} />
              <span className="notif-dot" />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
              onClick={() => navigate('/dashboard/settings')}>
              <div className="avatar">{user.name.charAt(0)}</div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '13px', fontWeight: 600 }}>{user.name}</span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{user.role}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="page-content">
          <Outlet />
        </main>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #menu-toggle { display: flex !important; }
          .search-bar { width: 160px !important; }
        }
      `}</style>
    </div>
  )
}
