# Mini Task Tracker (Next.js + Node.js)

A minimal, polished task tracker demonstrating a clean full-stack structure, good UX/a11y, server-side validation, URL-persisted filters/search, and optimistic UI with subtle animations.

## Tech
- Frontend: Next.js App Router, JSX, shadcn/ui, SWR, Framer Motion
- Backend: Next.js API Routes (Node.js), in-memory store (session-lifetime)
- A11y: Labeled form fields, focusable controls, ARIA error semantics

## Run locally
- In v0: open the preview; no extra setup required.
- In a standard Next.js project: ensure Tailwind + shadcn are configured, then run dev. No DB required.

## Features
- Create (title required, description optional) with client+server validation
- List tasks with created date and status
- Filter All / Active / Completed and search (case-insensitive across title/description)
- Toggle done/undone, delete tasks
- URL persistence for filters/search
- Optimistic updates + toasts for feedback; graceful empty/loading/error states

## Trade-offs
- In-memory storage resets on server restart (per assignment scope).
- Client-side filtering for responsiveness; API-side filters are easy to add later.

## Improvements (next)
- API query params for filtering/search and simple pagination
- Persist to a local file during runtime
- Inline editing with validation
- Basic tests for API routes
