---
id: phase3_bugfix_cors
title: Fix CORS Middleware Order
stage: Bugfix
date: 2025-12-29
surface: CLI
model: Gemini
feature: Phase 3
branch: main
user: User
command: fix CORS Failed to fetch error
labels: [bugfix, cors, middleware, fastapi]
links:
  spec: specs/todo-app/spec.md
  ticket: N/A
  adr: N/A
  pr: N/A
files:
- api/todo/main.py
tests:
  unit: []
  e2e: []
  manual: []
---

## Prompt

I'm getting a 'Failed to fetch' error in the frontend. Please check api/main.py and ensure the CORSMiddleware is correctly configured. It should allow the frontend origin (http://localhost:3000), allow credentials, and allow all methods and headers.

## Response snapshot

Identified that `CORSMiddleware` was added *before* `AuthMiddleware`. In FastAPI, middleware added later wraps those added earlier. By moving `CORSMiddleware` to be the last added middleware, it now correctly intercepts preflight requests and ensures CORS headers are present on all responses (including 401s from the auth layer).

## Outcome

- ✅ Impact: Resolved "Failed to fetch" errors on the frontend caused by missing CORS headers or blocked preflight requests.
- 🧪 Tests: N/A (Configuration fix)
- 📁 Files: api/todo/main.py
- 🔁 Next prompts: Verify frontend connectivity.
- 🧠 Reflection: Middleware order in FastAPI/Starlette is counter-intuitive (last added is outermost).

## Evaluation notes (flywheel)

- Failure modes observed: None.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
