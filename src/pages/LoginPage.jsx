import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Building2, Eye, EyeOff, ArrowRight, Lock, Mail, Shield } from 'lucide-react'
import { useApp } from '../App'

export default function LoginPage() {
  const { login, addToast } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [forgot, setForgot] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      addToast('error', 'Missing fields', 'Please enter email and password')
      return
    }
    setLoading(true)
    setTimeout(() => {
      login()
      addToast('success', 'Welcome back!', 'Logged in successfully')
      navigate('/dashboard')
    }, 1200)
  }

  const handleForgot = (e) => {
    e.preventDefault()
    addToast('success', 'Email sent!', 'Password reset link sent to your email')
    setForgot(false)
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0c1a2e 100%)'
    }}>
      {/* Left panel */}
      <div style={{
        flex: 1, padding: '60px', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        background: 'linear-gradient(160deg, rgba(99,102,241,0.15) 0%, rgba(6,182,212,0.08) 100%)',
        borderRight: '1px solid rgba(255,255,255,0.06)'
      }} className="login-left">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 48 }}>
          <div style={{ width: 44, height: 44, background: 'linear-gradient(135deg,#6366f1,#06b6d4)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Building2 size={24} color="white" />
          </div>
          <span style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 22, color: 'white' }}>
            ArchEstimate <span style={{ color: '#818cf8' }}>AI</span>
          </span>
        </div>

        <h1 style={{ fontSize: 42, fontWeight: 900, color: 'white', lineHeight: 1.2, marginBottom: 20 }}>
          Estimate smarter,<br />
          <span style={{ background: 'linear-gradient(135deg,#818cf8,#06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            build faster.
          </span>
        </h1>
        <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, marginBottom: 48, maxWidth: 380 }}>
          Join 100+ architects and contractors who use ArchEstimate AI to win more projects with accurate, professional estimates.
        </p>

        {[
          { icon: Shield, text: 'Bank-level data security' },
          { icon: ArrowRight, text: '95% faster than manual estimation' },
          { icon: Lock, text: 'Trusted by professionals' },
        ].map(({ icon: Icon, text }) => (
          <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(99,102,241,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon size={15} color="#818cf8" />
            </div>
            <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)' }}>{text}</span>
          </div>
        ))}
      </div>

      {/* Right panel - Form */}
      <div style={{ width: '460px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 48px' }} className="login-right">
        <div style={{ width: '100%', maxWidth: 380 }}>
          {!forgot ? (
            <>
              <div style={{ marginBottom: 36, textAlign: 'center' }}>
                <h2 style={{ fontSize: 28, fontWeight: 800, color: 'white', marginBottom: 8 }}>Welcome back</h2>
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14 }}>Sign in to your account to continue</p>
              </div>

              <div style={{
                background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)',
                borderRadius: 12, padding: '12px 16px', marginBottom: 24,
                display: 'flex', alignItems: 'center', gap: 10
              }}>
                <Shield size={16} color="#818cf8" />
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
                  Demo: Use <strong style={{ color: '#818cf8' }}>any email and password</strong> to continue
                </span>
              </div>

              <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div className="form-group">
                  <label className="form-label" style={{ color: 'rgba(255,255,255,0.7)' }}>Email Address</label>
                  <div style={{ position: 'relative' }}>
                    <Mail size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
                    <input
                      className="form-input"
                      type="email"
                      placeholder="rajesh@archestimate.ai"
                      value={form.email}
                      onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                      style={{ paddingLeft: 42, background: 'rgba(255,255,255,0.05)', border: '1.5px solid rgba(255,255,255,0.1)', color: 'white' }}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" style={{ color: 'rgba(255,255,255,0.7)' }}>Password</label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
                    <input
                      className="form-input"
                      type={showPass ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={form.password}
                      onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                      style={{ paddingLeft: 42, paddingRight: 42, background: 'rgba(255,255,255,0.05)', border: '1.5px solid rgba(255,255,255,0.1)', color: 'white' }}
                    />
                    <button type="button" onClick={() => setShowPass(!showPass)}
                      style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)' }}>
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="button" onClick={() => setForgot(true)}
                    style={{ background: 'none', border: 'none', color: '#818cf8', fontSize: 13, cursor: 'pointer', fontWeight: 600 }}>
                    Forgot Password?
                  </button>
                </div>
                <button type="submit" className="btn btn-primary btn-lg" disabled={loading}
                  style={{ width: '100%', opacity: loading ? 0.7 : 1 }}>
                  {loading ? 'Signing in...' : <>Sign In <ArrowRight size={18} /></>}
                </button>
              </form>

              <p style={{ textAlign: 'center', marginTop: 24, fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>
                Don&apos;t have an account?{' '}
                <span style={{ color: '#818cf8', fontWeight: 600, cursor: 'pointer' }} onClick={() => navigate('/login')}>
                  Sign up free
                </span>
              </p>
            </>
          ) : (
            <div>
              <h2 style={{ fontSize: 26, fontWeight: 800, color: 'white', marginBottom: 8 }}>Reset Password</h2>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14, marginBottom: 28 }}>Enter your email to receive a reset link</p>
              <form onSubmit={handleForgot} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="form-group">
                  <label className="form-label" style={{ color: 'rgba(255,255,255,0.7)' }}>Email</label>
                  <input className="form-input" type="email" placeholder="your@email.com"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1.5px solid rgba(255,255,255,0.1)', color: 'white' }} />
                </div>
                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>Send Reset Link</button>
                <button type="button" className="btn btn-ghost" style={{ color: 'rgba(255,255,255,0.5)' }} onClick={() => setForgot(false)}>
                  ← Back to Login
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .login-left { display: flex !important; }
        @media (max-width: 768px) {
          .login-left { display: none !important; }
          .login-right { width: 100% !important; padding: 40px 24px !important; }
        }
      `}</style>
    </div>
  )
}
