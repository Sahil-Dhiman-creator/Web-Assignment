export async function fetcher(url, init) {
  const res = await fetch(url, init)
  const contentType = res.headers.get("Content-Type") || ""
  const isJSON = contentType.includes("application/json")
  const data = isJSON ? await res.json().catch(() => null) : null
  if (!res.ok) {
    const message = data?.message || `Request failed (${res.status})`
    const err = new Error(message)
    err.status = res.status
    err.data = data
    throw err
  }
  return data
}
