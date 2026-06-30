import { useNavigate } from 'react-router-dom'
import { Download, Share2, Printer, CheckCircle, Building2, AlertCircle } from 'lucide-react'
import { useApp } from '../App'

export default function QuotationPage() {
  const { currentEstimate, addToast } = useApp()
  const navigate = useNavigate()

  const fmt = (n) => '₹' + n.toLocaleString('en-IN')
  const today = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
  const quoteNo = 'AE-2026-' + Math.floor(1000 + Math.random() * 9000)

  const mockAction = (label) => {
    addToast('success', label, 'Action completed successfully')
  }

  if (!currentEstimate) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: 20, textAlign: 'center' }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AlertCircle size={36} color="#f59e0b" />
        </div>
        <h2 style={{ fontSize: 22, fontWeight: 700 }}>No Estimate Found</h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: 360 }}>Generate an estimate first to view the quotation. Go to the Estimates page to create one.</p>
        <button className="btn btn-primary" onClick={() => navigate('/dashboard/estimates')}>
          Go to Estimate Generator
        </button>
      </div>
    )
  }

  const est = currentEstimate
  const items = [
    { desc: 'Material Cost (Civil works, bricks, cement, steel)', qty: est.totalArea, unit: 'sqft', rate: Math.round(est.breakdown.material / est.totalArea), amount: est.breakdown.material },
    { desc: 'Labour Charges (Skilled & unskilled workers)', qty: est.totalArea, unit: 'sqft', rate: Math.round(est.breakdown.labour / est.totalArea), amount: est.breakdown.labour },
    { desc: 'Electrical Works (Wiring, fixtures, panels)', qty: 1, unit: 'Lot', rate: est.breakdown.electrical, amount: est.breakdown.electrical },
    { desc: 'Plumbing & Sanitation Works', qty: 1, unit: 'Lot', rate: est.breakdown.plumbing, amount: est.breakdown.plumbing },
    { desc: 'Interior Finishing (Paint, tiles, woodwork)', qty: est.totalArea, unit: 'sqft', rate: Math.round(est.breakdown.finishing / est.totalArea), amount: est.breakdown.finishing },
    ...(est.extrasTotal > 0 ? [{ desc: 'Additional Features (' + est.extras.join(', ') + ')', qty: 1, unit: 'Lot', rate: est.extrasTotal, amount: est.extrasTotal }] : [])
  ]

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 className="page-title">Quotation</h1>
          <p className="page-subtitle">Professional estimate quotation ready for client</p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn btn-outline btn-sm" onClick={() => mockAction('PDF Downloaded')}>
            <Download size={15} /> Download PDF
          </button>
          <button className="btn btn-outline btn-sm" onClick={() => mockAction('Quote Shared via link')}>
            <Share2 size={15} /> Share Quote
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => window.print()}>
            <Printer size={15} /> Print
          </button>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 900, margin: '0 auto' }} id="quotation-print">
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, var(--dark) 0%, #1e1b4b 100%)',
          padding: '36px 40px', borderRadius: '16px 16px 0 0',
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 20
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg,#6366f1,#06b6d4)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Building2 size={20} color="white" />
              </div>
              <div>
                <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 20, color: 'white' }}>ArchEstimate AI</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>Smart Construction Cost Estimation</div>
              </div>
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.8 }}>
              <div>Coimbatore, Tamil Nadu - 641001</div>
              <div>hello@archestimate.ai · +91 98765 43210</div>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 32, fontFamily: 'Outfit', fontWeight: 900, color: 'white', letterSpacing: 1 }}>QUOTATION</div>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>#{quoteNo}</div>
            <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 4, textAlign: 'right' }}>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>Date: <span style={{ color: 'white' }}>{today}</span></div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>Valid: <span style={{ color: 'white' }}>30 days</span></div>
            </div>
          </div>
        </div>

        <div style={{ padding: '36px 40px', display: 'flex', flexDirection: 'column', gap: 32 }}>
          {/* Client & Project Info */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            {[
              { title: '📋 Client Information', rows: [['Client Name', est.clientName], ['Project Type', est.projectType], ['Location', est.location || 'N/A']] },
              { title: '🏗️ Project Information', rows: [['Project Name', est.projectName], ['Total Area', `${est.totalArea?.toLocaleString()} sqft`], ['Construction Quality', est.quality]] }
            ].map(section => (
              <div key={section.title} style={{ background: 'var(--bg)', borderRadius: 12, padding: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12, color: 'var(--text)' }}>{section.title}</div>
                {section.rows.map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                    <span style={{ color: 'var(--text-muted)' }}>{k}</span>
                    <span style={{ fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Cost Table */}
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16 }}>💰 Cost Breakdown</div>
            <div className="table-wrap">
              <table className="table" style={{ border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
                <thead>
                  <tr style={{ background: 'var(--dark)' }}>
                    <th style={{ color: 'white', background: 'var(--dark)' }}>Description</th>
                    <th style={{ color: 'white', background: 'var(--dark)', textAlign: 'center' }}>Qty</th>
                    <th style={{ color: 'white', background: 'var(--dark)', textAlign: 'center' }}>Unit</th>
                    <th style={{ color: 'white', background: 'var(--dark)', textAlign: 'right' }}>Rate (₹)</th>
                    <th style={{ color: 'white', background: 'var(--dark)', textAlign: 'right' }}>Amount (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, i) => (
                    <tr key={i}>
                      <td style={{ fontSize: 13 }}>{item.desc}</td>
                      <td style={{ textAlign: 'center', fontSize: 13 }}>{item.qty.toLocaleString()}</td>
                      <td style={{ textAlign: 'center', fontSize: 13 }}>{item.unit}</td>
                      <td style={{ textAlign: 'right', fontSize: 13 }}>{item.rate.toLocaleString()}</td>
                      <td style={{ textAlign: 'right', fontWeight: 600 }}>{fmt(item.amount)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr style={{ background: 'linear-gradient(135deg, #ede9fe, #dbeafe)' }}>
                    <td colSpan={4} style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 16, padding: '16px' }}>GRAND TOTAL</td>
                    <td style={{ textAlign: 'right', fontFamily: 'Outfit', fontWeight: 900, fontSize: 20, color: 'var(--primary)', padding: '16px' }}>
                      {fmt(est.grandTotal)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Terms */}
          <div style={{ background: '#fef3c7', borderRadius: 12, padding: 20, border: '1px solid #fde68a' }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10, color: '#92400e' }}>📝 Terms & Conditions</div>
            {['This quotation is valid for 30 days from the date of issue.', '25% advance payment required to commence work.', 'Material costs are subject to market rate variations.', 'GST at 18% applicable on labour charges as per norms.'].map((t, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, fontSize: 13, color: '#92400e', marginBottom: 6 }}>
                <CheckCircle size={14} style={{ flexShrink: 0, marginTop: 2 }} />{t}
              </div>
            ))}
          </div>

          {/* Signature */}
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
            {['Client Signature', 'Authorized Signature'].map(sig => (
              <div key={sig} style={{ textAlign: 'center' }}>
                <div style={{ width: 200, height: 60, borderBottom: '2px solid var(--border)', marginBottom: 8 }} />
                <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>{sig}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
