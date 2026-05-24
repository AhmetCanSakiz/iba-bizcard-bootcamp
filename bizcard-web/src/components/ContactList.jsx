const ICONS = {
  email: '📧',
  phone: '📱',
  website: '🌐',
  location: '📍',
  linkedin: '💼',
  twitter: '🐦',
}

export default function ContactList({ items }) {
  return (
    <ul style={{ listStyle: 'none', textAlign: 'left' }}>
      {items.map((item, index) => (
        <li
          key={index}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 0',
            borderBottom: index < items.length - 1 ? '1px solid #f1f5f9' : 'none',
            fontSize: 14,
            color: '#475569',
          }}
        >
          <span style={{ fontSize: 18, width: 24, textAlign: 'center' }}>
            {ICONS[item.type] || '•'}
          </span>

          {item.href ? (
            <a
              href={item.href}
              style={{ color: '#3b82f6', textDecoration: 'none' }}
              onMouseOver={e => (e.target.style.textDecoration = 'underline')}
              onMouseOut={e => (e.target.style.textDecoration = 'none')}
            >
              {item.label}
            </a>
          ) : (
            <span>{item.label}</span>
          )}
        </li>
      ))}
    </ul>
  )
}
