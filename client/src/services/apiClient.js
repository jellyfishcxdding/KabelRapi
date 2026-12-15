const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL
const API_BASE_URL = configuredBaseUrl
  ? configuredBaseUrl.replace(/\/+$/, '')
  : 'http://127.0.0.1:8000/api/v1'

export class ApiError extends Error {
  constructor(message, status, details = null) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

function getErrorMessage(payload, fallback) {
  if (payload && typeof payload.detail === 'string') {
    return payload.detail
  }
  return fallback
}

export async function requestJson(path, options = {}) {
  const headers = new Headers(options.headers)
  headers.set('Accept', 'application/json')

  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  let response

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
    })
  } catch (error) {
    const message = error instanceof Error
      ? error.message
      : 'Could not reach the API.'
    throw new ApiError(message, 0)
  }

  let payload = null

  try {
    payload = await response.json()
  } catch {
    if (response.ok) {
      throw new ApiError('The API returned an invalid response.', response.status)
    }
  }

  if (!response.ok) {
    const message = getErrorMessage(payload, `API request failed (${response.status}).`)
    throw new ApiError(message, response.status, payload)
  }

  return payload
}
