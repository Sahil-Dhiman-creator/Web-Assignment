"use client"

import TaskItem from "./task-item"
import { Card, CardContent } from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (!tasks.length) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">
          No tasks found. Try changing filters or create a new task.
        </CardContent>
      </Card>
    )
  }

  return (
    <ul className="space-y-3">
      <AnimatePresence initial={false}>
        {tasks.map((t) => (
          <motion.li
            key={t.id}
            layout
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <TaskItem task={t} onToggle={onToggle} onDelete={onDelete} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}
