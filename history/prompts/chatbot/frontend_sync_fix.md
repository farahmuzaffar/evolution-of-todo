---
id: frontend_sync_fix
title: Fix UI Refresh after Chatbot Operations
stage: Implementation
date: 2025-12-29
surface: CLI
model: Gemini
feature: chatbot
branch: main
user: User
command: fix UI doesn't update after chat
labels: [implementation, frontend, react, events]
links:
  spec: specs/todo-app/chatbot.md
  ticket: N/A
  adr: N/A
  pr: N/A
files:
- web/src/components/Chat/ChatWindow.tsx
- web/src/app/tasks/page.tsx
tests:
  unit: []
  e2e: []
  manual: []
---

## Prompt

"The 'mark completed' function works in the database but the UI doesn't update until a manual refresh. Please:Update the ChatWindow component in web/src/components/Chat/ChatWindow.tsx.Implem..."

## Response snapshot

Implemented a custom event-based synchronization mechanism. `ChatWindow` now dispatches a `task-updated` event after every successful chatbot interaction. `TasksPage` listens for this event and triggers a data refresh, ensuring that changes made via natural language are immediately reflected in the main task list.

## Outcome

- ✅ Impact: Real-time synchronization between the chatbot's actions and the main UI.
- 🧪 Tests: N/A
- 📁 Files: web/src/components/Chat/ChatWindow.tsx, web/src/app/tasks/page.tsx
- 🔁 Next prompts: None
- 🧠 Reflection: Custom events effectively bridge disjointed React components.

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
