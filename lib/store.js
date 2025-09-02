// In-memory task store for this server instance/session.
// Task: { id: string, title: string, description?: string, done: boolean, createdAt: string }

let tasks = []

function genId() {
  return Math.random().toString(36).slice(2, 10)
}

export function list() {
  return tasks.slice().sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
}

export function query({ status = "all", q = "" } = {}) {
  const all = list()
  const needle = (q || "").toLowerCase()
  return all.filter((t) => {
    const matchesStatus = status === "all" ? true : status === "active" ? !t.done : t.done
    const hay = (t.title + " " + (t.description || "")).toLowerCase()
    const matchesQuery = !needle || hay.includes(needle)
    return matchesStatus && matchesQuery
  })
}

export function create({ title, description }) {
  if (typeof title !== "string" || !title.trim()) {
    const err = new Error("Title is required")
    err.status = 400
    throw err
  }
  const t = title.trim()
  if (t.length > 80) {
    const err = new Error("Title must be 80 characters or less")
    err.status = 400
    throw err
  }
  const task = {
    id: genId(),
    title: t,
    description: description?.trim() || undefined,
    done: false,
    createdAt: new Date().toISOString(),
  }
  tasks.unshift(task)
  return task
}

export function update(id, patch) {
  const i = tasks.findIndex((t) => t.id === id)
  if (i === -1) {
    const err = new Error("Task not found")
    err.status = 404
    throw err
  }
  const cur = tasks[i]
  const next = { ...cur }
  if (patch.title !== undefined) {
    const t = String(patch.title).trim()
    if (!t) {
      const err = new Error("Title is required")
      err.status = 400
      throw err
    }
    if (t.length > 80) {
      const err = new Error("Title must be 80 characters or less")
      err.status = 400
      throw err
    }
    next.title = t
  }
  if (patch.description !== undefined) {
    next.description = String(patch.description || "").trim() || undefined
  }
  if (patch.done !== undefined) {
    next.done = !!patch.done
  }
  tasks[i] = next
  return next
}

export function remove(id) {
  const before = tasks.length
  tasks = tasks.filter((t) => t.id !== id)
  if (tasks.length === before) {
    const err = new Error("Task not found")
    err.status = 404
    throw err
  }
}
