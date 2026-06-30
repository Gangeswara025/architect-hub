import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Building2, Globe, Bell, Moon, Shield, LogOut, Save, Camera } from 'lucide-react'
import { useApp } from '../App'

export default function SettingsPage() {
  const { user, setUser, logout, addToast } = useApp()
  const navigate = useNavigate()
  const [profile, setProfile] = useState({ name: user.name, email: user.email, company: user.company, role: user.role, phone: '+91 98765 43210' })
  const [prefs, setPrefs] = useState({ currency: 'INR', theme: 'Light', notifications: true, emailAlerts: true, smsAlerts: false })
  const [activeTab, setActiveTab] = useState('profile')

  const handleSave = () => {
    setUser(prev => ({ ...prev, ...profile }))
    addToast('success', 'Settings Saved', 'Your changes have been saved successfully')
  }

  const handleLogout = () => {
    logout()
    addToast('success', 'Logged out', 'See you next time!')
    navigate('/')
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'preferences', label: 'Preferences', icon: Globe },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
  ]

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Manage your account, preferences and notifications</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 28 }}>
        {/* Sidebar Tabs */}
        <div className="card" style={{ padding: '12px', height: 'fit-content' }}>
          {tabs.map(tab => {
            const Icon = tab.icon
            return (
              <button key={tab.id}
                className={`sidebar-link ${activeTab === tab.id ? 'active' : ''}`}
                style={{ color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-muted)', background: activeTab === tab.id ? 'rgba(99,102,241,0.08)' : 'none', width: '100%' }}
                onClick={() => setActiveTab(tab.id)}>
                <Icon size={16} />
                {tab.label}
              </button>
            )
          })}
          <div style={{ borderTop: '1px solid var(--border)', marginTop: 12, paddingTop: 12 }}>
            <button className="sidebar-link" style={{ color: 'var(--danger)', width: '100%' }} onClick={handleLogout}>
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>

        {/* Content */}
        <div>
          {activeTab === 'profile' && (
            <div className="card">
              <div className="card-header">
                <div style={{ fontWeight: 700, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <User size={18} color="var(--primary)" /> Profile Information
                </div>
              </div>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {/* Avatar */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                  <div style={{ position: 'relative' }}>
                    <div style={{
                      width: 80, height: 80, borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 28, fontWeight: 800, color: 'white'
                    }}>
                      {profile.name.charAt(0)}
                    </div>
                    <button style={{
                      position: 'absolute', bottom: 0, right: 0,
                      width: 28, height: 28, borderRadius: '50%',
                      background: 'var(--primary)', border: '2px solid white',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', color: 'white'
                    }} onClick={() => addToast('info', 'Upload Photo', 'Photo upload feature coming soon')}>
                      <Camera size={12} />
                    </button>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 18 }}>{profile.name}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{profile.role}</div>
                    <div style={{ fontSize: 12, color: 'var(--primary)', marginTop: 4, fontWeight: 600 }}>Pro Plan</div>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input className="form-input" value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input className="form-input" type="email" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Company Name</label>
                    <input className="form-input" value={profile.company} onChange={e => setProfile(p => ({ ...p, company: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input className="form-input" value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Role / Designation</label>
                    <input className="form-input" value={profile.role} onChange={e => setProfile(p => ({ ...p, role: e.target.value }))} />
                  </div>
                </div>
                <div>
                  <button className="btn btn-primary" onClick={handleSave}><Save size={16} /> Save Changes</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div className="card">
              <div className="card-header">
                <div style={{ fontWeight: 700, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Globe size={18} color="var(--primary)" /> Preferences
                </div>
              </div>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <div className="form-group">
                  <label className="form-label">Currency</label>
                  <select className="form-select" value={prefs.currency} onChange={e => setPrefs(p => ({ ...p, currency: e.target.value }))}>
                    <option value="INR">₹ Indian Rupee (INR)</option>
                    <option value="USD">$ US Dollar (USD)</option>
                    <option value="GBP">£ British Pound (GBP)</option>
                    <option value="EUR">€ Euro (EUR)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Theme</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
                    {['Light', 'Dark', 'System'].map(t => (
                      <div key={t}
                        style={{
                          padding: '14px', borderRadius: 12, border: `2px solid ${prefs.theme === t ? 'var(--primary)' : 'var(--border)'}`,
                          background: prefs.theme === t ? 'rgba(99,102,241,0.06)' : 'white',
                          cursor: 'pointer', textAlign: 'center', fontWeight: 600, fontSize: 14,
                          color: prefs.theme === t ? 'var(--primary)' : 'var(--text-muted)', transition: 'all 0.2s'
                        }}
                        onClick={() => { setPrefs(p => ({ ...p, theme: t })); addToast('info', 'Theme', `${t} theme selected`) }}>
                        {t === 'Light' ? '☀️' : t === 'Dark' ? '🌙' : '💻'}<br />{t}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Language</label>
                  <select className="form-select">
                    <option>English</option>
                    <option>Tamil</option>
                    <option>Hindi</option>
                  </select>
                </div>
                <button className="btn btn-primary" onClick={handleSave}><Save size={16} /> Save Preferences</button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card">
              <div className="card-header">
                <div style={{ fontWeight: 700, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Bell size={18} color="var(--primary)" /> Notification Settings
                </div>
              </div>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {[
                  { key: 'notifications', label: 'Push Notifications', desc: 'Receive in-app notifications for project updates' },
                  { key: 'emailAlerts', label: 'Email Alerts', desc: 'Get email notifications for new estimates and reports' },
                  { key: 'smsAlerts', label: 'SMS Alerts', desc: 'Receive SMS for urgent project milestones' },
                ].map((item, i) => (
                  <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 15 }}>{item.label}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{item.desc}</div>
                    </div>
                    <div className={`toggle ${prefs[item.key] ? 'on' : ''}`}
                      onClick={() => setPrefs(p => ({ ...p, [item.key]: !p[item.key] }))} />
                  </div>
                ))}
                <div style={{ marginTop: 24 }}>
                  <button className="btn btn-primary" onClick={handleSave}><Save size={16} /> Save Notification Settings</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="card">
              <div className="card-header">
                <div style={{ fontWeight: 700, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Shield size={18} color="var(--primary)" /> Security Settings
                </div>
              </div>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ background: '#d1fae5', borderRadius: 12, padding: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Shield size={20} color="#065f46" />
                  <div>
                    <div style={{ fontWeight: 600, color: '#065f46', fontSize: 14 }}>Account is Secure</div>
                    <div style={{ fontSize: 12, color: '#047857' }}>Two-factor authentication is recommended</div>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Current Password</label>
                  <input className="form-input" type="password" placeholder="••••••••" />
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">New Password</label>
                    <input className="form-input" type="password" placeholder="••••••••" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Confirm New Password</label>
                    <input className="form-input" type="password" placeholder="••••••••" />
                  </div>
                </div>
                <div>
                  <button className="btn btn-primary" onClick={() => addToast('success', 'Password Updated', 'Your password has been changed')}><Save size={16} /> Update Password</button>
                </div>
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20 }}>
                  <div style={{ fontWeight: 700, marginBottom: 12, color: 'var(--danger)' }}>Danger Zone</div>
                  <button className="btn btn-danger btn-sm" onClick={() => addToast('warning', 'Account Deletion', 'Please contact support to delete your account')}>
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
