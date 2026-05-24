import { useState } from 'react'
import { WEBHOOK_SAVE_CARD } from '../config.js'
import { sanitizeForm } from '../utils/sanitize.js'
import { useRateLimit } from '../utils/useRateLimit.js'

const STATUS = { idle: 'idle', loading: 'loading', success: 'success', error: 'error' }

export default function SaveCardForm({ onShowPrivacy }) {
  const [open, setOpen]     = useState(false)
  const [status, setStatus] = useState(STATUS.idle)
  const [form, setForm]     = useState({ name: '', email: '', company: '' })
  const [consent, setConsent] = useState(false)
  const { blocked, remaining, attempt } = useRateLimit(30000)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!attempt()) return
    setStatus(STATUS.loading)

    try {
      const payload = {
        ...sanitizeForm(form),
        timestamp: new Date().toISOString(),
      }
      await fetch(WEBHOOK_SAVE_CARD, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Webhook-Secret': import.meta.env.VITE_WEBHOOK_SECRET || '',
        },
        body: JSON.stringify(payload),
      })
      setStatus(STATUS.success)
      setForm({ name: '', email: '', company: '' })
      setConsent(false)
    } catch {
      setStatus(STATUS.error)
    }
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} style={styles.primaryBtn}>
        💾 Kartı Kaydet
      </button>
    )
  }

  if (status === STATUS.success) {
    return (
      <div style={styles.successBox}>
        <p style={{ fontSize: 20, marginBottom: 8 }}>✅</p>
        <p style={{ fontWeight: 600, color: '#16a34a', marginBottom: 4 }}>Kaydedildi!</p>
        <p style={{ fontSize: 13, color: '#64748b', marginBottom: 16 }}>
          Bilgileriniz alındı, kısa süre içinde size ulaşacağız.
        </p>
        <button onClick={() => { setStatus(STATUS.idle); setOpen(false) }} style={styles.secondaryBtn}>
          Kapat
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.formHeader}>
        <p style={styles.formTitle}>İletişim Bilgilerini Kaydet</p>
        <button type="button" onClick={() => setOpen(false)} style={styles.closeBtn}>✕</button>
      </div>

      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Adınız Soyadınız"
        required
        style={styles.input}
      />
      <input
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        placeholder="E-posta adresiniz"
        required
        style={styles.input}
      />
      <input
        name="company"
        value={form.company}
        onChange={handleChange}
        placeholder="Şirket (opsiyonel)"
        style={styles.input}
      />

      {/* KVKK Açık Rıza */}
      <label style={styles.consentLabel}>
        <input
          type="checkbox"
          checked={consent}
          onChange={e => setConsent(e.target.checked)}
          required
          style={{ marginRight: 8, flexShrink: 0 }}
        />
        <span style={{ fontSize: 12, color: '#64748b', lineHeight: 1.5 }}>
          Kişisel verilerimin işlenmesine ilişkin{' '}
          <button
            type="button"
            onClick={onShowPrivacy}
            style={styles.inlineLink}
          >
            Gizlilik Politikası
          </button>
          'nı okudum ve kabul ediyorum.
        </span>
      </label>

      {status === STATUS.error && (
        <p style={{ color: '#dc2626', fontSize: 13 }}>
          Bir hata oluştu, lütfen tekrar deneyin.
        </p>
      )}

      {blocked && (
        <p style={{ color: '#f59e0b', fontSize: 12 }}>
          Lütfen {remaining} saniye bekleyin.
        </p>
      )}

      <button
        type="submit"
        disabled={status === STATUS.loading || !consent || blocked}
        style={{
          ...styles.primaryBtn,
          opacity: (!consent || blocked) ? 0.5 : 1,
          cursor: (!consent || blocked) ? 'not-allowed' : 'pointer',
        }}
      >
        {status === STATUS.loading ? 'Gönderiliyor...' : 'Gönder'}
      </button>
    </form>
  )
}

const styles = {
  form: {
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: 12,
    padding: 16,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  formHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  formTitle: { fontWeight: 600, fontSize: 14, color: '#1e293b' },
  closeBtn: {
    background: 'none', border: 'none', color: '#94a3b8', fontSize: 16, cursor: 'pointer', padding: 4,
  },
  input: {
    border: '1px solid #e2e8f0', borderRadius: 8, padding: '10px 12px',
    fontSize: 14, outline: 'none', width: '100%', color: '#1e293b',
  },
  consentLabel: {
    display: 'flex', alignItems: 'flex-start', gap: 4,
    padding: '8px 0', cursor: 'pointer',
  },
  inlineLink: {
    background: 'none', border: 'none', color: '#3b82f6',
    cursor: 'pointer', fontSize: 12, padding: 0, textDecoration: 'underline',
  },
  primaryBtn: {
    background: '#3b82f6', color: 'white', border: 'none',
    borderRadius: 8, padding: '12px 16px', fontSize: 14,
    fontWeight: 600, cursor: 'pointer', width: '100%',
  },
  secondaryBtn: {
    background: '#e2e8f0', color: '#64748b', border: 'none',
    borderRadius: 8, padding: '10px 16px', fontSize: 14, cursor: 'pointer', width: '100%',
  },
  successBox: {
    background: '#f0fdf4', border: '1px solid #bbf7d0',
    borderRadius: 12, padding: 20, textAlign: 'center',
  },
}
