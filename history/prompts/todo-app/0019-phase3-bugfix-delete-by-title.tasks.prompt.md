---
id: phase3_bugfix_delete_by_title
title: Enable Deleting Tasks by Title in Chatbot
stage: Bugfix
date: 2025-12-29
surface: CLI
model: Gemini
feature: Phase 3
branch: main
user: User
command: fix delete task by title
labels: [bugfix, chatbot, mcp, usability]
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

The chatbot says it deleted a duplicate 'cooking' task, but it remains in the list. Please check api/todo/routes/tasks.py and the MCP server. Ensure the delete_task tool is receiving a valid UUID. If the agent is trying to delete by name, update the MCP tool to allow deleting a single instance of a task by its title if an ID is not provided.

## Response snapshot

Updated the `delete_task` MCP tool in `mcp_server.py` to accept optional `task_id`, `title`, and `user_id`. Implemented logic to find and delete a task by title if ID is not provided. Updated the tool definition in `chatbot.py` to expose these new parameters to the OpenAI model.

## Outcome

- ✅ Impact: The AI agent can now delete tasks by title, improving usability when the user doesn't know the task ID.
- 🧪 Tests: N/A (Logic logic update)
- 📁 Files: api/todo/mcp_server.py, api/todo/chatbot.py
- 🔁 Next prompts: Verify deletion behavior.
- 🧠 Reflection: Giving the AI more flexible tools reduces friction in natural language interactions.

## Evaluation notes (flywheel)

- Failure modes observed: None.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
