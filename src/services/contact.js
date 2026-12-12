import site from '../config/site'
import { hasBackend, request } from './api'

/**
 * Sends the contact form.
 *  - VITE_API_URL set → POST {name, email, message} to `${VITE_API_URL}/api/contact` (your own backend).
 *  - Otherwise        → FormSubmit (formsubmit.co), a free service that forwards each message
 *                       to site.email. No server, database or API key needed.
 *                       The very first message triggers a one-time activation email to that
 *                       address: open it and click "Activate", then all messages arrive normally.
 */
export async function sendContactMessage({ name, email, message }) {
  if (hasBackend()) {
    return request('/api/contact', { method: 'POST', body: { name, email, message } })
  }

  let res
  try {
    res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name,
        email,
        message,
        _replyto: email,
        _subject: `Portfolio message from ${name}`,
        _template: 'table',
        _captcha: 'false',
      }),
    })
  } catch {
    throw new Error('Could not reach the server. Please check your connection or email me directly.')
  }

  let data = null
  try {
    data = await res.json()
  } catch {
    /* non-JSON response */
  }
  if (!res.ok || (data && (data.success === 'false' || data.success === false))) {
    throw new Error((data && data.message) || 'Your message could not be sent. Please email me directly.')
  }
  return { ok: true }
}
