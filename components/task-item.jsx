"use client"

import { memo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"

function TaskItemBase({ task, onToggle, onDelete }) {
  const created = new Date(task.createdAt)
  const createdLabel = isNaN(created) ? "" : created.toLocaleString()

  return (
    <Card role="group" className="transition-colors hover:bg-accent/30">
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div className="pt-1">
            <Checkbox
              checked={task.done}
              onCheckedChange={(v) => onToggle(task.id, !!v)}
              aria-label={task.done ? "Mark as active" : "Mark as completed"}
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-3">
              <h3
                className={
                  "text-base font-medium text-pretty " + (task.done ? "line-through text-muted-foreground" : "")
                }
              >
                {task.title}
              </h3>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onDelete(task.id)}
                aria-label={`Delete task: ${task.title}`}
                className="opacity-80 group-hover:opacity-100"
              >
                Delete
              </Button>
            </div>
            {task.description ? (
              <p className="mt-1 text-sm text-muted-foreground text-pretty">{task.description}</p>
            ) : null}
            <p className="mt-2 text-xs text-muted-foreground">
              Created: <time dateTime={task.createdAt}>{createdLabel}</time>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

const TaskItem = memo(TaskItemBase)
export default TaskItem
