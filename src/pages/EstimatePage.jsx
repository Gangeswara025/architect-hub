import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calculator, CheckCircle, Sparkles, Home, Building } from 'lucide-react'
import { useApp } from '../App'

const RATES = { Basic: 1800, Standard: 2200, Premium: 2800 }
const QUALITY_EXTRA = { Basic: { labour: 0.35, electrical: 0.08, plumbing: 0.06, finishing: 0.07 }, Standard: { labour: 0.38, electrical: 0.09, plumbing: 0.07, finishing: 0.09 }, Premium: { labour: 0.42, electrical: 0.12, plumbing: 0.09, finishing: 0.13 } }
const ADD_EXTRA = { 'Compound Wall': 85000, 'Modular Kitchen': 145000, 'False Ceiling': 95000, 'Solar Panels': 175000 }

const emptyForm = {
  clientName: '', projectName: '', location: '', projectType: 'Residential',
  area: '', quality: 'Standard', floors: '1', extras: []
}

export default function EstimatePage() {
  const { addToast, setCurrentEstimate } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState(emptyForm)
  const [estimate, setEstimate] = useState(null)
  const [loading, setLoading] = useState(false)

  const toggleExtra = (item) => {
    setForm(p => ({
      ...p,
      extras: p.extras.includes(item) ? p.extras.filter(e => e !== item) : [...p.extras, item]
    }))
  }

  const generateEstimate = (e) => {
    e.preventDefault()
    if (!form.area || !form.clientName || !form.projectName) {
      addToast('error', 'Missing Fields', 'Please fill in all required fields')
      return
    }
    setLoading(true)
    setTimeout(() => {
      const area = parseFloat(form.area)
      const rate = RATES[form.quality]
      const ratios = QUALITY_EXTRA[form.quality]
      const floors = parseInt(form.floors)
      const totalArea = area * floors
      const baseTotal = totalArea * rate
      const material = Math.round(baseTotal * 0.6)
      const labour = Math.round(baseTotal * ratios.labour)
      const electrical = Math.round(baseTotal * ratios.electrical)
      const plumbing = Math.round(baseTotal * ratios.plumbing)
      const finishing = Math.round(baseTotal * ratios.finishing)
      const extrasTotal = form.extras.reduce((sum, e) => sum + ADD_EXTRA[e], 0)
      const grandTotal = material + labour + electrical + plumbing + finishing + extrasTotal
      const result = {
        ...form, totalArea,
        breakdown: { material, labour, electrical, plumbing, finishing },
        extrasTotal, grandTotal, ratePerSqft: rate,
        date: new Date().toLocaleDateString('en-IN')
      }
      setEstimate(result)
      setCurrentEstimate(result)
      setLoading(false)
      addToast('success', 'Estimate Generated!', `Total: ₹${(grandTotal / 100000).toFixed(1)}L`)
    }, 1500)
  }

  const fmt = (n) => '₹' + n.toLocaleString('en-IN')
  const pct = (val, total) => ((val / total) * 100).toFixed(1) + '%'

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'grid', gridTemplateColumns: estimate ? '1fr 1fr' : '1fr', gap: 28 }}>
        {/* Form */}
        <div>
          <div className="page-header">
            <h1 className="page-title">Estimate Generator</h1>
            <p className="page-subtitle">Fill in project details to generate a smart cost estimate</p>
          </div>
          <div className="card">
            <div className="card-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 16 }}>
                <Calculator size={18} color="var(--primary)" /> Project Details
              </div>
            </div>
            <form onSubmit={generateEstimate}>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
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
                  <label className="form-label">Location</label>
                  <input className="form-input" placeholder="e.g. Coimbatore, Tamil Nadu" value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} />
                </div>

                {/* Project Type */}
                <div className="form-group">
                  <label className="form-label">Project Type</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {[{ v: 'Residential', icon: Home }, { v: 'Commercial', icon: Building }].map(({ v, icon: Icon }) => (
                      <div key={v}
                        className={`checkbox-group ${form.projectType === v ? 'checked' : ''}`}
                        onClick={() => setForm(p => ({ ...p, projectType: v }))}>
                        <div className="checkbox-box">
                          {form.projectType === v && <CheckCircle size={12} color="white" />}
                        </div>
                        <Icon size={16} color={form.projectType === v ? 'var(--primary)' : 'var(--text-muted)'} />
                        <span style={{ fontWeight: 600, fontSize: 14 }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Area (sqft) *</label>
                    <input className="form-input" type="number" placeholder="e.g. 1800" value={form.area} onChange={e => setForm(p => ({ ...p, area: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Number of Floors</label>
                    <select className="form-select" value={form.floors} onChange={e => setForm(p => ({ ...p, floors: e.target.value }))}>
                      {[...Array(10)].map((_, i) => <option key={i+1} value={i+1}>{i+1} Floor{i > 0 ? 's' : ''}</option>)}
                    </select>
                  </div>
                </div>

                {/* Quality */}
                <div className="form-group">
                  <label className="form-label">Construction Quality</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
                    {['Basic', 'Standard', 'Premium'].map(q => (
                      <div key={q}
                        className={`checkbox-group ${form.quality === q ? 'checked' : ''}`}
                        onClick={() => setForm(p => ({ ...p, quality: q }))}>
                        <div className="checkbox-box">
                          {form.quality === q && <CheckCircle size={12} color="white" />}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 13 }}>{q}</div>
                          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>₹{RATES[q]}/sqft</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Extras */}
                <div className="form-group">
                  <label className="form-label">Additional Features</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {Object.entries(ADD_EXTRA).map(([item, cost]) => (
                      <div key={item}
                        className={`checkbox-group ${form.extras.includes(item) ? 'checked' : ''}`}
                        onClick={() => toggleExtra(item)}>
                        <div className="checkbox-box">
                          {form.extras.includes(item) && <CheckCircle size={12} color="white" />}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13 }}>{item}</div>
                          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>+₹{(cost/1000).toFixed(0)}K</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={loading}>
                  {loading ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                      Generating Estimate...
                    </span>
                  ) : (
                    <><Sparkles size={18} /> Generate Estimate</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Estimate Result */}
        {estimate && (
          <div className="animate-slide-up">
            <div style={{ marginBottom: 28 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Estimate Result</h2>
              <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>AI-generated breakdown for {estimate.projectName}</p>
            </div>

            {/* Grand Total */}
            <div style={{
              background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
              borderRadius: 20, padding: 28, color: 'white', marginBottom: 20
            }}>
              <div style={{ fontSize: 13, opacity: 0.8, marginBottom: 4 }}>Grand Total Estimate</div>
              <div style={{ fontSize: 48, fontWeight: 900, fontFamily: 'Outfit' }}>{fmt(estimate.grandTotal)}</div>
              <div style={{ fontSize: 13, opacity: 0.7, marginTop: 6 }}>
                {estimate.totalArea.toLocaleString()} sqft · {estimate.quality} Quality · ₹{estimate.ratePerSqft}/sqft
              </div>
            </div>

            {/* Breakdown Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
              {[
                { label: 'Material Cost', key: 'material', color: '#6366f1', icon: '🧱' },
                { label: 'Labour Cost', key: 'labour', color: '#06b6d4', icon: '👷' },
                { label: 'Electrical', key: 'electrical', color: '#f59e0b', icon: '⚡' },
                { label: 'Plumbing', key: 'plumbing', color: '#10b981', icon: '🔧' },
                { label: 'Finishing', key: 'finishing', color: '#8b5cf6', icon: '✨' },
              ].map(item => (
                <div key={item.key} style={{
                  background: 'white', borderRadius: 14, padding: 18,
                  border: `1.5px solid ${item.color}22`,
                  boxShadow: `0 2px 8px ${item.color}14`
                }}>
                  <div style={{ fontSize: 20, marginBottom: 6 }}>{item.icon}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>{item.label}</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: item.color }}>{fmt(estimate.breakdown[item.key])}</div>
                  <div style={{ fontSize: 11, color: 'var(--gray-light)' }}>{pct(estimate.breakdown[item.key], estimate.grandTotal)}</div>
                  {/* Progress bar */}
                  <div style={{ height: 4, background: '#f1f5f9', borderRadius: 2, marginTop: 8 }}>
                    <div style={{ height: '100%', width: pct(estimate.breakdown[item.key], estimate.grandTotal), background: item.color, borderRadius: 2, transition: 'width 1s ease' }} />
                  </div>
                </div>
              ))}
              {estimate.extrasTotal > 0 && (
                <div style={{ background: 'white', borderRadius: 14, padding: 18, border: '1.5px solid #ef444422' }}>
                  <div style={{ fontSize: 20, marginBottom: 6 }}>🏗️</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Additional Features</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: '#ef4444' }}>{fmt(estimate.extrasTotal)}</div>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => navigate('/dashboard/quotation')}>
                View Full Quotation →
              </button>
              <button className="btn btn-outline" onClick={() => setEstimate(null)}>
                New Estimate
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
