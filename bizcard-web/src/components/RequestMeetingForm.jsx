import { useState } from 'react'
import { WEBHOOK_MEETING } from '../config.js'

const STATUS = { idle: 'idle', loading: 'loading', success: 'success', error: 'error' }

export default function RequestMeetingForm() {
  const [open, setOpen]     = useState(false)
  const [status, setStatus] = useState(STATUS.idle)
  const [form, setForm]     = useState({ name: '', email: '', topic: '' })

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus(STATUS.loading)

    try {
      await fetch(WEBHOOK_MEETING, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, timestamp: new Date().toISOString() }),
      })
      setStatus(STATUS.success)
      setForm({ name: '', email: '', topic: '' })
    } catch {
      setStatus(STATUS.error)
    }
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} style={styles.outlineBtn}>
        📅 Toplantı Talep Et
      </button>
    )
  }

  if (status === STATUS.success) {
    return (
      <div style={styles.successBox}>
        <p style={{ fontSize: 20, marginBottom: 8 }}>📬</p>
        <p style={{ fontWeight: 600, color: '#16a34a', marginBottom: 4 }}>Talebiniz Alındı!</p>
        <p style={{ fontSize: 13, color: '#64748b', marginBottom: 16 }}>
          Müsait saatler için size e-posta ile dönüş yapılacak.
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
        <p style={styles.formTitle}>Toplantı Talep Et</p>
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
        name="topic"
        value={form.topic}
        onChange={handleChange}
        placeholder="Toplantı konusu"
        required
        style={styles.input}
      />

      {status === STATUS.error && (
        <p style={{ color: '#dc2626', fontSize: 13, marginBottom: 8 }}>
          Bir hata oluştu, lütfen tekrar deneyin.
        </p>
      )}

      <button type="submit" disabled={status === STATUS.loading} style={styles.primaryBtn}>
        {status === STATUS.loading ? 'Gönderiliyor...' : 'Talep Gönder'}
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
  formTitle: {
    fontWeight: 600,
    fontSize: 14,
    color: '#1e293b',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: '#94a3b8',
    fontSize: 16,
    cursor: 'pointer',
    padding: 4,
  },
  input: {
    border: '1px solid #e2e8f0',
    borderRadius: 8,
    padding: '10px 12px',
    fontSize: 14,
    outline: 'none',
    width: '100%',
    color: '#1e293b',
  },
  primaryBtn: {
    background: '#6366f1',
    color: 'white',
    border: 'none',
    borderRadius: 8,
    padding: '12px 16px',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    width: '100%',
  },
  outlineBtn: {
    background: 'white',
    color: '#6366f1',
    border: '2px solid #6366f1',
    borderRadius: 8,
    padding: '12px 16px',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    width: '100%',
  },
  secondaryBtn: {
    background: '#e2e8f0',
    color: '#64748b',
    border: 'none',
    borderRadius: 8,
    padding: '10px 16px',
    fontSize: 14,
    cursor: 'pointer',
    width: '100%',
  },
  successBox: {
    background: '#f0fdf4',
    border: '1px solid #bbf7d0',
    borderRadius: 12,
    padding: 20,
    textAlign: 'center',
  },
}
