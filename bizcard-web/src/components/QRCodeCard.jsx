import { QRCodeSVG } from 'qrcode.react'
import { QR_TRACKING_URL } from '../config.js'

export default function QRCodeCard() {
  return (
    <div style={styles.container}>
      <QRCodeSVG
        value={QR_TRACKING_URL}
        size={120}
        bgColor="white"
        fgColor="#1e293b"
        level="M"
      />
      <p style={styles.label}>Kartı tarayarak kaydet</p>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    padding: '16px 0',
    borderTop: '1px solid #e2e8f0',
    borderBottom: '1px solid #e2e8f0',
    margin: '16px 0',
  },
  label: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
  },
}
