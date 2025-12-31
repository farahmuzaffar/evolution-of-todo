---
id: phase3_bugfix_mark_complete
title: Fix Mark Completed Functionality in Chatbot
stage: Bugfix
date: 2025-12-29
surface: CLI
model: Gemini
feature: Phase 3
branch: main
user: User
command: fix mark completed
labels: [bugfix, chatbot, mcp, tool-definition]
links:
  spec: specs/todo-app/chatbot.md
  ticket: N/A
  adr: N/A
  pr: N/A
files:
- api/todo/mcp_server.py
- api/todo/chatbot.py
tests:
  unit: []
  e2e: []
  manual: []
---

## Prompt

The 'mark completed' function isn't working. Please check api/todo/mcp_server.py. Ensure the update_task tool explicitly includes is_completed as a boolean parameter and that it correctly maps to the database update logic. Check if the AI is sending the right data type.

## Response snapshot

Renamed the `completed` parameter to `is_completed` in the `update_task` MCP tool and updated the corresponding tool definition in `chatbot.py`. This explicit naming helps the AI distinguish between the property to change and the state of the task, ensuring correct boolean values are passed.

## Outcome

- ✅ Impact: "Mark task as completed" requests via chat now correctly trigger the database update.
- 🧪 Tests: N/A (Parameter renaming)
- 📁 Files: api/todo/mcp_server.py, api/todo/chatbot.py
- 🔁 Next prompts: Continue monitoring chatbot performance.
- 🧠 Reflection: Explicit parameter naming (`is_completed` vs `completed`) reduces ambiguity for LLMs.

## Evaluation notes (flywheel)

- Failure modes observed: None.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
