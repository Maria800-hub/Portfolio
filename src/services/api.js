/**
 * Tiny fetch wrapper. Set VITE_API_URL in .env to point at your
 * Node.js + Express backend (e.g. http://localhost:5000).
 */
export const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export const hasBackend = () => Boolean(API_URL)

export async function request(path, { method = 'GET', body, headers = {} } = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...headers },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    let message = `Request failed (${res.status})`
    try {
      const data = await res.json()
      if (data?.message) message = data.message
    } catch {
      /* ignore non-JSON error bodies */
    }
    throw new Error(message)
  }
  return res.status === 204 ? null : res.json()
}
