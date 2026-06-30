import { useState } from 'react'
import { Plus, Search, MapPin, Ruler, X, CheckCircle, FolderOpen, Eye } from 'lucide-react'
import { useApp } from '../App'

const initialProjects = [
  { id: 1, name: 'Kumar Residence', client: 'Ramesh Kumar', location: 'Erode', area: 1800, floors: 2, type: 'Residential', status: 'Completed' },
  { id: 2, name: 'Royal Villa', client: 'Priya Sharma', location: 'Coimbatore', area: 2200, floors: 3, type: 'Residential', status: 'In Progress' },
  { id: 3, name: 'Tech Park Office', client: 'InfoSys Ltd', location: 'Coimbatore', area: 8500, floors: 5, type: 'Commercial', status: 'Review' },
  { id: 4, name: 'Green Homes Block-A', client: 'GreenEco Builders', location: 'Tirupur', area: 4200, floors: 4, type: 'Residential', status: 'Completed' },
  { id: 5, name: 'Lakshmi Bhavan', client: 'Senthil Nair', location: 'Salem', area: 1500, floors: 2, type: 'Residential', status: 'Pending' },
  { id: 6, name: 'Metro Commercial Complex', client: 'Arjun Developers', location: 'Chennai', area: 12000, floors: 8, type: 'Commercial', status: 'In Progress' },
]

const statusBadge = {
  'Completed': 'badge-success', 'In Progress': 'badge-info',
  'Review': 'badge-warning', 'Pending': 'badge-gray',
}

const emptyForm = { clientName: '', projectName: '', location: '', area: '', floors: '1', constructionType: 'Residential' }

export default function ProjectsPage() {
  const { addToast } = useApp()
  const [projects, setProjects] = useState(initialProjects)
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [successPopup, setSuccessPopup] = useState(false)
  const [filter, setFilter] = useState('All')

  const filtered = projects.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.client.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || p.status === filter
    return matchSearch && matchFilter
  })

  const handleSave = (e) => {
    e.preventDefault()
    if (!form.clientName || !form.projectName || !form.location || !form.area) {
      addToast('error', 'Missing fields', 'Please fill all required fields')
      return
    }
    const newProject = {
      id: Date.now(),
      name: form.projectName,
      client: form.clientName,
      location: form.location,
      area: parseInt(form.area),
      floors: parseInt(form.floors),
      type: form.constructionType,
      status: 'Pending',
    }
    setProjects(prev => [newProject, ...prev])
    setModalOpen(false)
    setForm(emptyForm)
    setSuccessPopup(true)
    setTimeout(() => setSuccessPopup(false), 3000)
    addToast('success', 'Project Created!', `${form.projectName} has been added successfully`)
  }

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">{projects.length} total projects · {projects.filter(p => p.status === 'In Progress').length} active</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
          <Plus size={16} /> Create New Project
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <div className="search-bar" style={{ width: 260 }}>
          <Search size={15} color="var(--text-muted)" />
          <input placeholder="Search projects..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {['All', 'In Progress', 'Completed', 'Pending', 'Review'].map(f => (
          <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-ghost'}`}
            style={{ border: filter === f ? 'none' : '1.5px solid var(--border)' }}
            onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="card">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Project Name</th>
                <th>Client Name</th>
                <th>Location</th>
                <th>Area</th>
                <th>Floors</th>
                <th>Type</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={9} style={{ textAlign: 'center', padding: '48px', color: 'var(--text-muted)' }}>
                  <FolderOpen size={40} style={{ display: 'block', margin: '0 auto 12px', opacity: 0.3 }} />
                  No projects found
                </td></tr>
              ) : filtered.map((p, i) => (
                <tr key={p.id}>
                  <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>#{String(i + 1).padStart(3, '0')}</td>
                  <td style={{ fontWeight: 600 }}>{p.name}</td>
                  <td>{p.client}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <MapPin size={12} color="var(--text-muted)" />{p.location}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Ruler size={12} color="var(--text-muted)" />{p.area.toLocaleString()} sqft
                    </div>
                  </td>
                  <td>{p.floors}</td>
                  <td><span className="badge badge-purple">{p.type}</span></td>
                  <td><span className={`badge ${statusBadge[p.status]}`}>{p.status}</span></td>
                  <td>
                    <button className="btn btn-sm btn-ghost" style={{ padding: '4px 10px' }}>
                      <Eye size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Project Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>Create New Project</h3>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>Fill in project details to get started</p>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={() => setModalOpen(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleSave}>
              <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Client Name *</label>
                    <input className="form-input" placeholder="e.g. Ramesh Kumar" value={form.clientName} onChange={e => setForm(p => ({ ...p, clientName: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Project Name *</label>
                    <input className="form-input" placeholder="e.g. Kumar Residence" value={form.projectName} onChange={e => setForm(p => ({ ...p, projectName: e.target.value }))} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Location *</label>
                  <input className="form-input" placeholder="e.g. Coimbatore, Tamil Nadu" value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} />
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Area (sqft) *</label>
                    <input className="form-input" type="number" placeholder="e.g. 1800" value={form.area} onChange={e => setForm(p => ({ ...p, area: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Number of Floors</label>
                    <select className="form-select" value={form.floors} onChange={e => setForm(p => ({ ...p, floors: e.target.value }))}>
                      {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} Floor{n > 1 ? 's' : ''}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Construction Type</label>
                  <select className="form-select" value={form.constructionType} onChange={e => setForm(p => ({ ...p, constructionType: e.target.value }))}>
                    <option>Residential</option>
                    <option>Commercial</option>
                    <option>Industrial</option>
                    <option>Mixed Use</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Project</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {successPopup && (
        <div style={{
          position: 'fixed', bottom: 32, left: '50%', transform: 'translateX(-50%)',
          background: 'var(--success)', color: 'white', borderRadius: 14, padding: '16px 28px',
          display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 8px 32px rgba(16,185,129,0.4)',
          zIndex: 2000, animation: 'slideUp 0.3s ease', fontWeight: 600
        }}>
          <CheckCircle size={20} />
          Project Created Successfully!
        </div>
      )}
    </div>
  )
}
