"use client"

import { useMemo, useState, useTransition } from "react"
import useSWR, { useSWRConfig } from "swr"
import { useRouter, useSearchParams } from "next/navigation"
import { motion, AnimatePresence, LayoutGroup } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Toaster } from "@/components/ui/toaster"
import { useToast } from "@/hooks/use-toast"
import TaskForm from "@/components/task-form"
import TaskFilters from "@/components/task-filters"
import TaskList from "@/components/task-list"
import { fetcher } from "@/lib/fetcher"

export default function HomePage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const { mutate } = useSWRConfig()

  const initialStatus = (searchParams.get("status") || "all").toLowerCase()
  const initialQuery = searchParams.get("q") || ""

  const [status, setStatus] = useState(initialStatus)
  const [query, setQuery] = useState(initialQuery)
  const [isPending, startTransition] = useTransition()

  // Fetch all tasks once; filter client-side for snappy UX
  const key = "/api/tasks"
  const { data, error, isLoading } = useSWR(key, fetcher, { revalidateOnFocus: false })
  const tasks = data?.tasks ?? []

  const filteredTasks = useMemo(() => {
    const q = query.trim().toLowerCase()
    return tasks.filter((t) => {
      const statusOk = status === "all" ? true : status === "active" ? !t.done : t.done
      const queryOk =
        q.length === 0
          ? true
          : (t.title || "").toLowerCase().includes(q) || (t.description || "").toLowerCase().includes(q)
      return statusOk && queryOk
    })
  }, [tasks, status, query])

  const onStatusChange = (next) => {
    setStatus(next)
    startTransition(() => {
      const sp = new URLSearchParams(Array.from(searchParams.entries()))
      sp.set("status", next)
      router.push(`/?${sp.toString()}`, { scroll: false })
    })
  }

  const onQueryChange = (val) => {
    setQuery(val)
    startTransition(() => {
      const sp = new URLSearchParams(Array.from(searchParams.entries()))
      if (val) sp.set("q", val)
      else sp.delete("q")
      router.push(`/?${sp.toString()}`, { scroll: false })
    })
  }

  const handleToggle = async (id, nextDone) => {
    // optimistic update
    await mutate(
      key,
      (current) => {
        if (!current?.tasks) return current
        return { ...current, tasks: current.tasks.map((t) => (t.id === id ? { ...t, done: nextDone } : t)) }
      },
      false,
    )
    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: nextDone }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json?.message || "Failed to update task")
      toast({ title: "Task updated", description: nextDone ? "Marked as completed." : "Marked as active." })
    } catch (e) {
      await mutate(key) // revert
      toast({ title: "Update failed", description: e.message, variant: "destructive" })
    } finally {
      await mutate(key) // refetch
    }
  }

  const handleDelete = async (id) => {
    await mutate(
      key,
      (current) => {
        if (!current?.tasks) return current
        return { ...current, tasks: current.tasks.filter((t) => t.id !== id) }
      },
      false,
    )
    try {
      const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json?.message || "Failed to delete task")
      toast({ title: "Task deleted", description: "The task was removed." })
    } catch (e) {
      await mutate(key) // revert
      toast({ title: "Delete failed", description: e.message, variant: "destructive" })
    } finally {
      await mutate(key) // refetch
    }
  }

  const handleCreate = async (payload) => {
    const tempId = `temp-${Math.random().toString(36).slice(2)}`
    const optimistic = {
      id: tempId,
      title: payload.title,
      description: payload.description || "",
      done: false,
      createdAt: new Date().toISOString(),
      _optimistic: true,
    }

    await mutate(
      key,
      (current) => {
        if (!current?.tasks) return { tasks: [optimistic] }
        return { ...current, tasks: [optimistic, ...current.tasks] }
      },
      false,
    )
    try {
      const res = await fetch(`/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json?.message || "Failed to create task")
      toast({ title: "Task added", description: "Your task was created." })
    } catch (e) {
      await mutate(key) // revert
      toast({ title: "Create failed", description: e.message, variant: "destructive" })
      throw e
    } finally {
      await mutate(key) // refetch
    }
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Toaster />
      <LayoutGroup>
        <motion.header
          layout
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mb-6"
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-balance">Mini Task Tracker</CardTitle>
              <CardDescription className="text-pretty">
                Create, filter, search, toggle, and delete tasks. Filters and search persist in the URL.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <TaskForm onCreate={handleCreate} />
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <TaskFilters value={status} onChange={onStatusChange} />
                <div className="flex items-center gap-2">
                  <label htmlFor="search" className="sr-only">
                    Search tasks
                  </label>
                  <Input
                    id="search"
                    placeholder="Search title or description"
                    value={query}
                    onChange={(e) => onQueryChange(e.target.value)}
                    aria-label="Search tasks"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.header>

        <section aria-live="polite" className="min-h-[200px]">
          {isLoading ? (
            <Card>
              <CardContent className="p-6 space-y-3">
                <div className="h-6 w-1/3 bg-muted animate-pulse rounded" />
                <div className="h-4 w-2/3 bg-muted animate-pulse rounded" />
                <div className="h-20 w-full bg-muted animate-pulse rounded" />
              </CardContent>
            </Card>
          ) : error ? (
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-destructive">Failed to load tasks. Please try again.</p>
                <Button className="mt-3 bg-transparent" variant="outline" onClick={() => mutate(key)}>
                  Retry
                </Button>
              </CardContent>
            </Card>
          ) : (
            <AnimatePresence initial={false} mode="popLayout">
              <TaskList tasks={filteredTasks} onToggle={handleToggle} onDelete={handleDelete} />
            </AnimatePresence>
          )}
        </section>
      </LayoutGroup>
    </main>
  )
}
