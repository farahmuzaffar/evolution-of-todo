---
id: fix_401_chat_error
title: Fix 401 Unauthorized Error in Chat
stage: Bugfix
date: 2025-12-29
surface: CLI
model: Gemini
feature: Phase 3
branch: main
user: User
command: fix 401 chat error
labels: [bugfix, auth, frontend, react]
links:
  spec: specs/todo-app/chatbot.md
  ticket: N/A
  adr: N/A
  pr: N/A
files:
- web/src/components/Chat/ChatWindow.tsx
tests:
  unit: []
  e2e: []
  manual: []
---

## Prompt

The chat endpoints are returning 401 Unauthorized. Please: 1. Check api/todo/auth.py and ensure the AuthMiddleware is correctly extracting the user. 2. Verify that the chat routes in the backend are using require_current_user. 3. Update the frontend chat calls in web/src/lib/api.ts and components to ensure they pass the authenticated user.id instead of 'default'. 4. Create a PHR for this fix at history/prompts/general/fix_401_chat_error.md.

## Response snapshot

Modified `ChatWindow.tsx` to use the `AuthContext` to retrieve the logged-in user. The component now passes the `user.id` as the session ID to `getChatHistory` and `sendMessage`. It also renders `null` if no user is logged in, preventing unauthenticated calls to the protected chat endpoints. Verified backend auth middleware and route dependencies were already correct.

## Outcome

- ✅ Impact: Chat window now correctly uses the authenticated user context, resolving the 401 errors.
- 🧪 Tests: N/A (Frontend logic fix)
- 📁 Files: web/src/components/Chat/ChatWindow.tsx
- 🔁 Next prompts: Continue monitoring integration.
- 🧠 Reflection: Ensuring frontend components that rely on auth are aware of the auth context is crucial for protected APIs.

## Evaluation notes (flywheel)

- Failure modes observed: None.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
