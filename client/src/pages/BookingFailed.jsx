import { Link } from 'react-router-dom'

export default function BookingFailed() {
  return (
    <main className="status-page failed-page">
      <section className="status-card failed-card">
        <p className="status-badge failed-badge">× SUBMISSION FAILED</p>
        <h1>Could Not Submit<br />Audit Request</h1>
        <p>We could not retrieve your on-site audit slot due to a connection timeout or temporary network issue. No booking was created and no charges were made.</p>
        <div className="diagnostic"><div><span>DIAGNOSTIC LOG</span><strong>ERR_SLOT_SYNC_504</strong></div><p>Scheduling timed out while validating your preferred slot. No booking was created.</p></div>
        <Link className="button button-primary" to="/booking">Try Submitting Again</Link>
        <a className="whatsapp-link" href="https://wa.me/6281288904410">▣ Book via WhatsApp (+62 812-8890-4410)</a>
        <div className="status-footer"><span>Prefer email? Send us your desk brief to</span><a href="mailto:hello@kabelrapi.id">hello@kabelrapi.id</a><span>Mon–Sat, 09:00–20:00 WIB</span></div>
      </section>
    </main>
  )
}
