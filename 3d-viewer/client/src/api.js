const API = import.meta.env.VITE_API_URL

export async function uploadModel(file) {
  const form = new FormData()
  form.append('model', file)
  const res = await fetch(`${API}/api/models/upload`, {
    method: 'POST',
    body: form
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error || 'Upload failed')
  }
  return res.json()
}

export async function saveSettings(settings) {
  const res = await fetch(`${API}/api/settings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(settings)
  })
  if (!res.ok) throw new Error('Save failed')
  return res.json()
}

export async function fetchSettings() {
  const res = await fetch(`${API}/api/settings`)
  if (!res.ok) throw new Error('Fetch failed')
  return res.json()
}