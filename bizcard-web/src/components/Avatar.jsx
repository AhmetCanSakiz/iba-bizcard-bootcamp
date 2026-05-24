export default function Avatar({ name, imageUrl }) {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={name}
        style={{
          width: 96,
          height: 96,
          borderRadius: '50%',
          objectFit: 'cover',
          margin: '0 auto 16px',
          display: 'block',
          border: '3px solid #e2e8f0',
        }}
      />
    )
  }

  // İlk harften oluşan avatar (resim yoksa)
  const initial = name ? name.charAt(0).toUpperCase() : '?'

  return (
    <div
      style={{
        width: 96,
        height: 96,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
        color: 'white',
        fontSize: 36,
        fontWeight: 700,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 16px',
      }}
    >
      {initial}
    </div>
  )
}
