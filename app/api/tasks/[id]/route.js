import { updateTask, deleteTask } from "@/lib/data"

export async function PATCH(req, { params }) {
  try {
    const { id } = params
    const body = await req.json().catch(() => ({}))

    const patch = {}
    if (typeof body.done === "boolean") patch.done = body.done
    if (typeof body.title === "string") {
      const t = body.title.trim()
      if (!t) return Response.json({ message: "Title cannot be empty." }, { status: 400 })
      if (t.length > 100) return Response.json({ message: "Title must be 100 characters or fewer." }, { status: 400 })
      patch.title = t
    }
    if (typeof body.description === "string") {
      patch.description = body.description.trim()
    }

    const updated = updateTask(id, patch)
    if (!updated) return Response.json({ message: "Task not found." }, { status: 404 })
    return Response.json({ task: updated }, { status: 200 })
  } catch {
    return Response.json({ message: "Unexpected error updating task." }, { status: 500 })
  }
}

export async function DELETE(_req, { params }) {
  try {
    const { id } = params
    const ok = deleteTask(id)
    if (!ok) return Response.json({ message: "Task not found." }, { status: 404 })
    return Response.json({ ok: true }, { status: 200 })
  } catch {
    return Response.json({ message: "Unexpected error deleting task." }, { status: 500 })
  }
}
