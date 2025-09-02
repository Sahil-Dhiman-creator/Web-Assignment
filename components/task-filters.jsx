"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const options = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
]

export default function TaskFilters({ value, onChange }) {
  return (
    <div className="relative inline-flex rounded-md border bg-background p-1">
      {options.map((opt) => {
        const active = value === opt.value
        return (
          <div key={opt.value} className="relative">
            {active && (
              <motion.div
                layoutId="segment"
                className="absolute inset-0 rounded-md bg-muted"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <Button
              type="button"
              variant="ghost"
              className={cn("relative z-10 rounded-md px-3", active ? "text-foreground" : "text-muted-foreground")}
              onClick={() => onChange(opt.value)}
              aria-pressed={active}
              aria-label={`Show ${opt.label} tasks`}
            >
              {opt.label}
            </Button>
          </div>
        )
      })}
    </div>
  )
}
