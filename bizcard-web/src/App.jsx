import ProfileCard from './components/ProfileCard.jsx'
import ContactList from './components/ContactList.jsx'
import SaveCardForm from './components/SaveCardForm.jsx'
import RequestMeetingForm from './components/RequestMeetingForm.jsx'
import QRCodeCard from './components/QRCodeCard.jsx'

const PROFILE = {
  name: 'Adınız Soyadınız',
  title: 'Ünvanınız',
  company: 'Şirket Adı',
  imageUrl: null,
}

const CONTACT_ITEMS = [
  { type: 'email',    label: 'email@sirket.com',   href: 'mailto:email@sirket.com' },
  { type: 'phone',    label: '+90 555 000 00 00',   href: null },
  { type: 'website',  label: 'sirket.com',          href: 'https://sirket.com' },
  { type: 'location', label: 'İstanbul, Türkiye',   href: null },
]

export default function App() {
  return (
    <div style={styles.card}>
      <ProfileCard name={PROFILE.name} title={PROFILE.title} company={PROFILE.company} imageUrl={PROFILE.imageUrl} />
      <hr style={styles.divider} />
      <ContactList items={CONTACT_ITEMS} />
      <QRCodeCard />
      <div style={styles.actions}>
        <SaveCardForm />
        <RequestMeetingForm />
      </div>
    </div>
  )
}

const styles = {
  card: { background: 'white', borderRadius: 16, padding: 32, boxShadow: '0 4px 24px rgba(0,0,0,0.08)' },
  divider: { border: 'none', borderTop: '1px solid #e2e8f0', margin: '24px 0' },
  actions: { display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 },
}
