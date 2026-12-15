import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { createBooking } from '../services/bookings.js'

const initialValues = {
  fullName: '',
  email: '',
  phone: '',
  packageName: 'WFH Desk + Monitor Pro',
  cableCount: '',
  setupNotes: '',
  dateTime: '',
}

function validateField(name, value) {
  if (name === 'fullName' && value.trim().length < 2) {
    return 'Please enter at least 2 characters.'
  }
  if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return 'Enter a valid email address.'
  }
  if (name === 'phone' && value.replace(/\D/g, '').length < 8) {
    return 'Enter a valid phone number.'
  }
  if (name === 'cableCount' && (!/^\d+$/.test(value) || Number(value) < 1)) {
    return 'Cable count must be a number greater than 0.'
  }
  if (name === 'setupNotes' && value.trim().length < 10) {
    return 'Please describe your setup in at least 10 characters.'
  }
  if (name === 'dateTime' && !value) {
    return 'Please select a preferred date and time.'
  }
  if (name === 'packageName' && !value) {
    return 'Please select a package.'
  }
  return ''
}

function getFormErrors(values) {
  const nextErrors = {}

  Object.entries(values).forEach(([name, value]) => {
    const error = validateField(name, value)
    if (error) {
      nextErrors[name] = error
    }
  })

  return nextErrors
}

export default function BookDeskAudit() {
  const navigate = useNavigate()
  const location = useLocation()
  const [values, setValues] = useState(() => {
    const nextValues = { ...initialValues }
    if (location.state?.packageName) {
      nextValues.packageName = location.state.packageName
    }
    return nextValues
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [createdBooking, setCreatedBooking] = useState(null)

  function handleBlur(event) {
    const { name, value } = event.target
    setErrors((current) => ({
      ...current,
      [name]: validateField(name, value),
    }))
  }

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))

    if (errors[name]) {
      setErrors((current) => ({
        ...current,
        [name]: validateField(name, value),
      }))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = getFormErrors(values)

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setIsSubmitting(true)

    try {
      const booking = await createBooking(values)
      setCreatedBooking(booking)
      setSubmitted(true)
    } catch (error) {
      navigate('/booking/failed', {
        state: {
          message: error instanceof Error ? error.message : 'Booking submission failed.',
        },
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  function viewConfirmation() {
    navigate('/booking/confirmed', {
      state: { booking: createdBooking },
    })
  }

  return (
    <main>
      <section className="page-hero compact">
        <div className="container">
          <p className="eyebrow">Home / Book Desk Audit</p>
          <h1>Schedule your on-site cable audit</h1>
          <p>Fill in your desk details below. Our lead technician confirms your slot via WhatsApp or email within 2 hours.</p>
        </div>
      </section>
      <section className="section booking-section">
        <div className="container booking-layout">
          <div>
            {submitted && (
              <div className="booking-success" role="status">
                <strong>✓ Audit request ready</strong>
                <span>Your {values.packageName} request is prepared. We’ll confirm your visit within 2 hours.</span>
                <button type="button" onClick={viewConfirmation}>View confirmation summary</button>
              </div>
            )}
            <form className="booking-form" onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <Field label="Full Name" name="fullName" value={values.fullName} onChange={handleChange} onBlur={handleBlur} error={errors.fullName} placeholder="Gracia Valenne" />
                <Field label="Email Address" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} placeholder="gracia@studio.id" />
                <Field label="WhatsApp Number" name="phone" value={values.phone} onChange={handleChange} onBlur={handleBlur} error={errors.phone} placeholder="+62 812-xxxx-xxxx" />
                <label>
                  Setup Package
                  <select name="packageName" value={values.packageName} onChange={handleChange} onBlur={handleBlur}>
                    <option>Kost &amp; Student Desk</option>
                    <option>WFH Desk + Monitor Pro</option>
                    <option>Studio &amp; Small Office</option>
                  </select>
                  {errors.packageName && <span className="field-error">{errors.packageName}</span>}
                </label>
                <Field label="Estimated Cable Count" name="cableCount" type="number" value={values.cableCount} onChange={handleChange} onBlur={handleBlur} error={errors.cableCount} placeholder="12" />
                <Field label="Preferred Date &amp; Time" name="dateTime" type="datetime-local" value={values.dateTime} onChange={handleChange} onBlur={handleBlur} error={errors.dateTime} />
                <label className="full-field">
                  Desk Setup Notes
                  <textarea name="setupNotes" value={values.setupNotes} onChange={handleChange} onBlur={handleBlur} placeholder="Tell us your desk material, monitor count, standing desk frame, and neighborhood." />
                  {errors.setupNotes && <span className="field-error">{errors.setupNotes}</span>}
                </label>
              </div>
              <button className="button submit-button" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Audit Request'}
              </button>
            </form>
          </div>
          <aside className="booking-aside">
            <div>
              <h2>Active Service Zones</h2>
              <p className="zone-note">FREE TRANSPORT WITHIN 15 KM</p>
              <div className="zone-list">
                <span>Jakarta Barat</span>
                <span>Jakarta Selatan</span>
                <span>Jakarta Pusat</span>
                <span>BSD &amp; Gading Serpong</span>
              </div>
            </div>
            <div className="workshop-card">
              <h2>Workshop &amp; Direct Contact</h2>
              <p>Jl. KH. Syahdan No. 18, Palmerah, Jakarta Barat</p>
              <strong>+62 812-8890-4410</strong>
              <a href="mailto:hello@kabelrapi.id">hello@kabelrapi.id</a>
              <p>Mon–Sat, 09:00–20:00 WIB</p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}

function Field({ label, name, value, onChange, onBlur, error, ...props }) {
  return (
    <label>
      {label}
      <input name={name} value={value} onChange={onChange} onBlur={onBlur} {...props} />
      {error && <span className="field-error">{error}</span>}
    </label>
  )
}