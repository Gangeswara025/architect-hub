import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Building2, CheckCircle, Star, ArrowRight, Play, BarChart3, Calculator, FileText, FolderOpen, Globe, AtSign, Share2, Mail, Phone, MapPin, Menu, X, Zap } from 'lucide-react'
import './LandingPage.css'

const features = [
  { icon: Calculator, title: 'Cost Estimation', desc: 'Generate accurate cost estimates in minutes using AI-powered algorithms tailored for Indian construction standards.' },
  { icon: FileText, title: 'Quotation Generator', desc: 'Create professional quotations instantly. Share with clients digitally or download as PDF with one click.' },
  { icon: BarChart3, title: 'Material Breakdown', desc: 'Detailed material quantity take-off with current market rates, helping you procure efficiently.' },
  { icon: FolderOpen, title: 'Project Management', desc: 'Track all your projects, clients, and estimates in one place with a clean, intuitive dashboard.' },
]

const stats = [
  { value: '500+', label: 'Estimates Generated' },
  { value: '100+', label: 'Architects & Engineers' },
  { value: '95%', label: 'Time Saved' },
  { value: '₹2Cr+', label: 'Projects Estimated' },
]

const pricing = [
  {
    name: 'Basic', price: '₹999', period: '/month', color: 'var(--gray-light)',
    features: ['Up to 10 projects', 'Basic cost estimation', 'PDF quotations', 'Email support'],
    cta: 'Get Started'
  },
  {
    name: 'Professional', price: '₹2,499', period: '/month', color: 'var(--primary)', popular: true,
    features: ['Unlimited projects', 'AI-powered estimation', 'Material breakdown', 'Priority support', 'Custom branding', 'Team access (3 users)'],
    cta: 'Start Free Trial'
  },
  {
    name: 'Enterprise', price: '₹5,999', period: '/month', color: 'var(--dark)',
    features: ['Unlimited everything', 'Custom integrations', 'Dedicated account manager', 'White-label solution', 'API access', 'Unlimited users'],
    cta: 'Contact Sales'
  },
]

export default function LandingPage() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [demoPlaying, setDemoPlaying] = useState(false)

  return (
    <div className="landing">
      {/* Navbar */}
      <nav className="landing-nav">
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: 38, height: 38, background: 'linear-gradient(135deg,#6366f1,#06b6d4)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Building2 size={20} color="white" />
            </div>
            <span className="nav-logo">ArchEstimate <span>AI</span></span>
          </div>

          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/login')}>Login</button>
            <button className="btn btn-primary btn-sm" onClick={() => navigate('/login')}>Start Free Trial</button>
            <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="mobile-menu">
            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <button className="btn btn-primary" onClick={() => navigate('/login')}>Login / Sign Up</button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-content">
          <div className="hero-badge">
            <Zap size={14} color="#f59e0b" />
            <span>AI-Powered Construction Estimation</span>
          </div>
          <h1 className="hero-title">
            Generate Construction<br />
            <span className="gradient-text">Cost Estimates</span><br />
            in Minutes
          </h1>
          <p className="hero-subtitle">
            Helping architects, civil engineers, and contractors create accurate quotations faster.
            Reduce estimation time by 95% with intelligent automation.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/login')}>
              Start Free Trial <ArrowRight size={18} />
            </button>
            <button className="btn btn-outline btn-lg watch-demo" onClick={() => setDemoPlaying(true)}>
              <div className="play-icon"><Play size={14} /></div>
              Watch Demo
            </button>
          </div>
          <div className="hero-trust">
            <div className="stars">{[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />)}</div>
            <span>Trusted by <strong>100+ architects</strong> across Tamil Nadu</span>
          </div>
        </div>

        {/* Hero Card Preview */}
        <div className="container">
          <div className="hero-preview">
            <div className="preview-header">
              <div style={{ display: 'flex', gap: 6 }}>
                {['#ef4444','#f59e0b','#10b981'].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />)}
              </div>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>ArchEstimate AI — Dashboard</span>
            </div>
            <div className="preview-stats">
              {[
                { label: 'Total Projects', val: '24', color: '#6366f1' },
                { label: 'Estimates Done', val: '128', color: '#06b6d4' },
                { label: 'Active Clients', val: '42', color: '#10b981' },
                { label: 'Revenue Saved', val: '₹4.2L', color: '#f59e0b' },
              ].map(s => (
                <div key={s.label} className="preview-stat-card" style={{ borderTop: `3px solid ${s.color}` }}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: s.color }}>{s.val}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map(s => (
              <div key={s.label} className="stat-item">
                <div className="stat-number">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Features</div>
            <h2>Everything you need to estimate smarter</h2>
            <p>A complete platform built for modern construction professionals</p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <div key={f.title} className="feature-card" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="feature-icon">
                    <Icon size={24} color="var(--primary)" />
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                  <div className="feature-link">Learn more <ArrowRight size={14} /></div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="section pricing-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Pricing</div>
            <h2>Simple, transparent pricing</h2>
            <p>Choose the plan that fits your business. Cancel anytime.</p>
          </div>
          <div className="pricing-grid">
            {pricing.map(plan => (
              <div key={plan.name} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
                {plan.popular && <div className="popular-badge">Most Popular</div>}
                <div className="plan-name">{plan.name}</div>
                <div className="plan-price">
                  {plan.price}<span className="plan-period">{plan.period}</span>
                </div>
                <ul className="plan-features">
                  {plan.features.map(feat => (
                    <li key={feat}>
                      <CheckCircle size={15} color="var(--success)" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`btn btn-lg ${plan.popular ? 'btn-primary' : 'btn-outline'}`}
                  style={{ width: '100%', marginTop: 'auto' }}
                  onClick={() => navigate('/login')}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Contact</div>
            <h2>Get in touch</h2>
            <p>Our team is ready to help you get started</p>
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item"><Mail size={20} color="var(--primary)" /><span>hello@archestimate.ai</span></div>
              <div className="contact-item"><Phone size={20} color="var(--primary)" /><span>+91 98765 43210</span></div>
              <div className="contact-item"><MapPin size={20} color="var(--primary)" /><span>Coimbatore, Tamil Nadu, India</span></div>
            </div>
            <form className="contact-form" onSubmit={e => e.preventDefault()}>
              <div className="form-grid">
                <div className="form-group"><label className="form-label">Name</label><input className="form-input" placeholder="Your name" /></div>
                <div className="form-group"><label className="form-label">Email</label><input className="form-input" placeholder="your@email.com" /></div>
              </div>
              <div className="form-group"><label className="form-label">Message</label><textarea className="form-textarea" rows={4} placeholder="How can we help?" /></div>
              <button type="submit" className="btn btn-primary btn-lg">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg,#6366f1,#06b6d4)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Building2 size={18} color="white" />
                </div>
                <span style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 18, color: 'white' }}>ArchEstimate <span style={{ color: 'var(--primary-light)' }}>AI</span></span>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.8, maxWidth: 280 }}>
                The smartest construction cost estimation platform for modern architects and contractors.
              </p>
              <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                {[Globe, AtSign, Share2].map((Icon, i) => (
                  <div key={i} className="social-link"><Icon size={16} /></div>
                ))}
              </div>
            </div>
            <div>
              <div className="footer-title">Product</div>
              {['Features', 'Pricing', 'Roadmap', 'Changelog'].map(l => <div key={l} className="footer-link">{l}</div>)}
            </div>
            <div>
              <div className="footer-title">Company</div>
              {['About Us', 'Blog', 'Careers', 'Press'].map(l => <div key={l} className="footer-link">{l}</div>)}
            </div>
            <div>
              <div className="footer-title">Support</div>
              {['Documentation', 'Help Center', 'Privacy Policy', 'Terms of Service'].map(l => <div key={l} className="footer-link">{l}</div>)}
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 ArchEstimate AI. All rights reserved.</span>
            <span>Made with ❤️ in India</span>
          </div>
        </div>
      </footer>

      {/* Demo Modal */}
      {demoPlaying && (
        <div className="modal-overlay" onClick={() => setDemoPlaying(false)}>
          <div className="modal" style={{ maxWidth: 640 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Product Demo</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setDemoPlaying(false)}><X size={18} /></button>
            </div>
            <div className="modal-body" style={{ padding: 0 }}>
              <div style={{ background: 'var(--dark)', height: 360, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16, borderRadius: '0 0 var(--radius-xl) var(--radius-xl)' }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(99,102,241,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid rgba(99,102,241,0.4)' }}>
                  <Play size={32} color="var(--primary-light)" />
                </div>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>Demo video would play here</p>
                <button className="btn btn-primary" onClick={() => { setDemoPlaying(false); navigate('/login') }}>
                  Try Live Demo Instead →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
