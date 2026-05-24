import Avatar from './Avatar.jsx'

export default function ProfileCard({ name, title, company, imageUrl }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 24 }}>
      <Avatar name={name} imageUrl={imageUrl} />

      <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1e293b', marginBottom: 4 }}>
        {name}
      </h1>
      <p style={{ fontSize: 14, color: '#64748b', marginBottom: 4 }}>
        {title}
      </p>
      <p style={{ fontSize: 14, fontWeight: 600, color: '#3b82f6' }}>
        {company}
      </p>
    </div>
  )
}
