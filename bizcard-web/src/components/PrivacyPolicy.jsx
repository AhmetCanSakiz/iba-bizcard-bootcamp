export default function PrivacyPolicy({ onClose }) {
  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h2 style={styles.title}>Gizlilik Politikası</h2>
          <button onClick={onClose} style={styles.closeBtn}>✕</button>
        </div>

        <div style={styles.content}>
          <p style={styles.date}>Son güncelleme: Mayıs 2026</p>

          <Section title="1. Toplanan Veriler">
            Bu uygulama üzerinden iletişim bilgileri formunu doldurduğunuzda aşağıdaki
            kişisel veriler toplanmaktadır:
            <ul style={styles.list}>
              <li>Ad ve soyad</li>
              <li>E-posta adresi</li>
              <li>Şirket adı (opsiyonel)</li>
              <li>Toplantı konusu (opsiyonel)</li>
              <li>Form gönderim tarihi ve saati</li>
            </ul>
          </Section>

          <Section title="2. Verilerin Kullanım Amacı">
            Toplanan veriler yalnızca şu amaçlarla kullanılmaktadır:
            <ul style={styles.list}>
              <li>Sizinle iletişim kurmak</li>
              <li>Toplantı talebinizi işlemek</li>
              <li>Size ilgili bilgi ve hizmetleri sunmak</li>
            </ul>
            Verileriniz üçüncü taraflarla satılmaz veya pazarlama amacıyla
            paylaşılmaz.
          </Section>

          <Section title="3. Veri Saklama Süresi">
            İletişim bilgileriniz, talebiniz karşılandıktan sonra en fazla
            <strong> 1 yıl</strong> süreyle saklanır. Bu sürenin sonunda verileriniz
            sistemden kalıcı olarak silinir.
          </Section>

          <Section title="4. Haklarınız (KVKK Madde 11)">
            6698 sayılı KVKK kapsamında aşağıdaki haklara sahipsiniz:
            <ul style={styles.list}>
              <li>Verilerinizin işlenip işlenmediğini öğrenme</li>
              <li>İşlenen verilere ilişkin bilgi talep etme</li>
              <li>Verilerin silinmesini isteme</li>
              <li>İşlemenin kısıtlanmasını talep etme</li>
            </ul>
            Bu haklarınızı kullanmak için{' '}
            <a href="mailto:kvkk@sirket.com" style={styles.link}>
              kvkk@sirket.com
            </a>{' '}
            adresine e-posta gönderebilirsiniz.
          </Section>

          <Section title="5. İletişim">
            Bu gizlilik politikasıyla ilgili sorularınız için:
            <br />
            <a href="mailto:kvkk@sirket.com" style={styles.link}>
              kvkk@sirket.com
            </a>
          </Section>
        </div>

        <button onClick={onClose} style={styles.doneBtn}>
          Anladım, Kapat
        </button>
      </div>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h3 style={{ fontSize: 14, fontWeight: 700, color: '#1e293b', marginBottom: 8 }}>
        {title}
      </h3>
      <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.6 }}>{children}</p>
    </div>
  )
}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    zIndex: 100,
  },
  modal: {
    background: 'white',
    borderRadius: 16,
    width: '100%',
    maxWidth: 500,
    maxHeight: '90vh',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 24px 16px',
    borderBottom: '1px solid #e2e8f0',
  },
  title: {
    fontSize: 18,
    fontWeight: 700,
    color: '#1e293b',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: '#94a3b8',
    fontSize: 18,
    cursor: 'pointer',
  },
  content: {
    padding: '20px 24px',
    overflowY: 'auto',
    flex: 1,
  },
  date: {
    fontSize: 12,
    color: '#94a3b8',
    marginBottom: 20,
  },
  list: {
    paddingLeft: 20,
    marginTop: 6,
    lineHeight: 1.8,
  },
  link: {
    color: '#3b82f6',
    textDecoration: 'none',
  },
  doneBtn: {
    margin: '0 24px 20px',
    background: '#3b82f6',
    color: 'white',
    border: 'none',
    borderRadius: 8,
    padding: '12px',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
  },
}
