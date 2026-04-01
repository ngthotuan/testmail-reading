const BASE = 'https://api.testmail.app/api/json'

export async function fetchEmails(apiKey, namespace, limit = 20, offset = 0) {
  const url = `${BASE}?apikey=${apiKey}&namespace=${namespace}&limit=${limit}&offset=${offset}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = await res.json()
  if (data.result !== 'success') throw new Error(data.message || 'API error')
  return data
}
