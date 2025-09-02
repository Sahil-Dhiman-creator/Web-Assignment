"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { motion } from "framer-motion"

export default function TaskForm({ onCreate }) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const t = title.trim()
    if (!t) return "Title is required."
    if (t.length > 100) return "Title must be 100 characters or fewer."
    return ""
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const v = validate()
    if (v) {
      setError(v)
      return
    }
    setError("")
    setSubmitting(true)
    try {
      await onCreate({ title: title.trim(), description: description.trim() })
      setTitle("")
      setDescription("")
    } catch {
      // error handled by parent toast; keep values so user can retry
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="grid gap-3"
      noValidate
    >
      <div className="grid gap-2">
        <label htmlFor="title" className="text-sm font-medium">
          Title <span className="text-muted-foreground">(required)</span>
        </label>
        <Input
          id="title"
          placeholder="e.g., Write status update"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? "title-error" : undefined}
        />
        {error ? (
          <p id="title-error" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
      </div>

      <div className="grid gap-2">
        <label htmlFor="description" className="text-sm font-medium">
          Description <span className="text-muted-foreground">(optional)</span>
        </label>
        <Textarea
          id="description"
          placeholder="Add details..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
      </div>

      <div className="flex items-center gap-2">
        <Button type="submit" disabled={submitting}>
          {submitting ? "Adding..." : "Add Task"}
        </Button>
      </div>
    </motion.form>
  )
}
