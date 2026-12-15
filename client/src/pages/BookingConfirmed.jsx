import { Link, useLocation, useNavigate } from 'react-router-dom'

function formatPreferredAt(preferredAt) {
  if (!preferredAt) {
    return 'Pending confirmation'
  }

  const date = new Date(preferredAt)
  if (Number.isNaN(date.getTime())) {
    return 'Pending confirmation'
  }

  return new Intl.DateTimeFormat('en-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Jakarta',
  }).format(date)
}

export default function BookingConfirmed() {
  const navigate = useNavigate()
  const location = useLocation()
  const booking = location.state?.booking

  return (
    <main className="status-page">
      <section className="status-card confirmed-card">
        <p className="status-badge confirmed-badge">✓ BOOKING CONFIRMED</p>
        <h1>Audit Request Confirmed</h1>
        <p>Thanks, {booking?.fullName || 'there'}. Our lead technician from Palmerah has received your desk specs and will confirm your slot by WhatsApp within 2 hours.</p>
        <div className="confirmation-grid">
          <div><span>BOOKING REFERENCE</span><strong>{booking?.bookingReference || 'Pending confirmation'}</strong></div>
          <div><span>SELECTED PACKAGE</span><strong>{booking?.packageName || 'Pending confirmation'}</strong></div>
          <div><span>ESTIMATED CABLE COUNT</span><strong>{booking?.cableCount || 'Pending'} cables</strong></div>
          <div><span>PREFERRED TIME</span><strong>{formatPreferredAt(booking?.preferredAt)}</strong></div>
        </div>
        <div className="before-arrival"><strong>Before our technician arrives</strong><p>Save open desk space and keep power adapters accessible.</p><p>Clear floor wires and note any items ready for mounting.</p></div>
        <div className="status-actions"><button className="button button-primary" type="button" onClick={() => navigate('/')}>Back to Home</button><Link className="button button-secondary" to="/transformations">Explore Transformations</Link></div>
      </section>
    </main>
  )
}
