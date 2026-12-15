import { requestJson } from './apiClient.js'

function mapBooking(booking) {
  return {
    id: booking.id,
    bookingReference: booking.booking_reference,
    status: booking.status,
    fullName: booking.full_name,
    email: booking.email,
    phone: booking.phone,
    packageName: booking.package_name,
    cableCount: booking.cable_count,
    setupNotes: booking.setup_notes,
    preferredAt: booking.preferred_at,
    createdAt: booking.created_at,
  }
}

export async function createBooking(values) {
  const preferredAt = new Date(values.dateTime)

  if (Number.isNaN(preferredAt.getTime())) {
    throw new TypeError('Preferred date and time is invalid.')
  }

  const payload = {
    full_name: values.fullName,
    email: values.email,
    phone: values.phone,
    package_name: values.packageName,
    cable_count: Number(values.cableCount),
    setup_notes: values.setupNotes,
    preferred_at: preferredAt.toISOString(),
  }

  const booking = await requestJson('/bookings', {
    method: 'POST',
    body: JSON.stringify(payload),
  })

  return mapBooking(booking)
}
