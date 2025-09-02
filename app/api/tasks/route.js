import { listTasks, createTask } from "@/lib/data"

export async function GET() {
  // Optional: support server-side filtering/search via query if needed later
  return Response.json({ tasks: listTasks() }, { status: 200 })
}

export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}))
    const title = (body.title || "").trim()
    const description = (body.description || "").trim()

    if (!title) {
      return Response.json({ message: "Title is required." }, { status: 400 })
    }
    if (title.length > 100) {
      return Response.json({ message: "Title must be 100 characters or fewer." }, { status: 400 })
    }

    const task = createTask({ title, description })
    return Response.json({ task }, { status: 201 })
  } catch {
    return Response.json({ message: "Unexpected error creating task." }, { status: 500 })
  }
}
