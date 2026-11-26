// Waitlist submission. Set VITE_WAITLIST_ENDPOINT in .env to send sign-ups
// to your backend (Formspree, Google Apps Script, your own API...).
// Every sign-up is also kept in localStorage as a fallback.

const STORAGE_KEY = 'Niajabiz_leads'

export function normalisePhone(value) {
  return value.replace(/[\s-]/g, '')
}

export function isValidNigerianPhone(value) {
  return /^(\+?234|0)[789][01]\d{8}$/.test(normalisePhone(value))
}

export async function submitLead(lead) {
  const entry = { ...lead, phone: normalisePhone(lead.phone), createdAt: new Date().toISOString() }

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    saved.push(entry)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
  } catch {
    // storage unavailable (private mode) — ignore
  }

  const endpoint = import.meta.env.VITE_WAITLIST_ENDPOINT
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(entry),
    })
    if (!res.ok) throw new Error('Could not submit. Please try again.')
  }
  return entry
}
