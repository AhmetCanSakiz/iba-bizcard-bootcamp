import { useState } from 'react'

// useState demo — Ders 1'de 5 dakikalık "state nedir?" gösterimi için kullanılır.
// Dersten sonra App.jsx'ten kaldırılır, sadece gösterim amaçlıdır.
export default function ClickCounter() {
  const [count, setCount] = useState(0)

  return (
    <div
      style={{
        background: '#f8fafc',
        border: '2px dashed #cbd5e1',
        borderRadius: 12,
        padding: '20px',
        textAlign: 'center',
        marginBottom: 24,
      }}
    >
      <p style={{ fontSize: 13, color: '#94a3b8', marginBottom: 8 }}>
        useState demo — React'in hafızası
      </p>
      <p style={{ fontSize: 48, fontWeight: 700, color: '#3b82f6', marginBottom: 16 }}>
        {count}
      </p>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        <button
          onClick={() => setCount(count + 1)}
          style={{
            background: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: 8,
            padding: '8px 20px',
            fontSize: 18,
            cursor: 'pointer',
          }}
        >
          +1
        </button>
        <button
          onClick={() => setCount(0)}
          style={{
            background: '#e2e8f0',
            color: '#64748b',
            border: 'none',
            borderRadius: 8,
            padding: '8px 16px',
            fontSize: 14,
            cursor: 'pointer',
          }}
        >
          Sıfırla
        </button>
      </div>
    </div>
  )
}
