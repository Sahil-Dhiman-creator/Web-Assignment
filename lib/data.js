/**
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} title
 * @property {string=} description
 * @property {boolean} done
 * @property {string} createdAt ISO string
 */

const store = {
  /** @type {Task[]} */
  tasks: [],
}

/** @returns {Task[]} */
export function listTasks() {
  // newest-first
  return store.tasks.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

/**
 * @param {{ title: string, description?: string }} input
 * @returns {Task}
 */
export function createTask(input) {
  const now = new Date().toISOString()
  const id = globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2)
  const task = {
    id,
    title: input.title,
    description: input.description || "",
    done: false,
    createdAt: now,
  }
  store.tasks.unshift(task)
  return task
}

/**
 * @param {string} id
 * @param {{ title?: string, description?: string, done?: boolean }} patch
 * @returns {Task | null}
 */
export function updateTask(id, patch) {
  const idx = store.tasks.findIndex((t) => t.id === id)
  if (idx === -1) return null
  store.tasks[idx] = { ...store.tasks[idx], ...patch }
  return store.tasks[idx]
}

/** @param {string} id */
export function deleteTask(id) {
  const idx = store.tasks.findIndex((t) => t.id === id)
  if (idx === -1) return false
  store.tasks.splice(idx, 1)
  return true
}
