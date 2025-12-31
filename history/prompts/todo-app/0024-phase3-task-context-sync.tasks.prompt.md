---
id: phase3_task_context_sync
title: Global Task State Sync with TaskContext
stage: Implementation
date: 2025-12-29
surface: CLI
model: Gemini
feature: Phase 3
branch: main
user: User
command: implement TaskContext for better sync
labels: [implementation, frontend, react, state-management]
links:
  spec: specs/todo-app/chatbot.md
  ticket: N/A
  adr: N/A
  pr: N/A
files:
- web/src/context/TaskContext.tsx
- web/src/app/layout.tsx
- web/src/app/tasks/page.tsx
- web/src/components/Chat/ChatWindow.tsx
tests:
  unit: []
  e2e: []
  manual: []
---

## Prompt

The UI isn't reflecting changes made by the chatbot. Please update web/src/components/Chat/ChatWindow.tsx to call the refreshTasks() function from our Task Context whenever a tool is successfully executed by the agent. This will force the frontend to sync with the database." please solve this issue

## Response snapshot

Created a `TaskContext` to manage task state globally. Wrapped the app in `TaskProvider`. Refactored `TasksPage` to consume global task state instead of local state. Updated `ChatWindow` to call `refreshTasks()` from the context upon successful chatbot actions, ensuring the UI stays in sync.

## Outcome

- ✅ Impact: Centralized task management and reliable UI synchronization between Chatbot and Task List.
- 🧪 Tests: N/A
- 📁 Files: web/src/context/TaskContext.tsx, web/src/app/layout.tsx, web/src/app/tasks/page.tsx, web/src/components/Chat/ChatWindow.tsx
- 🔁 Next prompts: None.
- 🧠 Reflection: Moving from custom events to a React Context is more idiomatic and scalable for global state.

## Evaluation notes (flywheel)

- Failure modes observed: None.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
