# Tasks: AI-Powered Todo Chatbot (Phase 3)

**Input**: specs/todo-app/chatbot.md, specs/todo-app/spec.md
**Prerequisites**: Phase II Implementation (T001-T017)

## Phase 1: Setup & Foundation

- [ ] T301 [P] Install dependencies: `openai`, `mcp`, `sqlmodel` (ensure updated)
- [ ] T302 [P] Configure environment variables for OpenAI API and MCP settings
- [ ] T303 Create `chat_history` table: `id`, `user_id`, `session_id`, `role`, `content`, `created_at`
- [ ] T304 [P] Run Alembic migration for `chat_history` table

## Phase 2: MCP Tools Layer

- [ ] T305 Define MCP Server in `api/todo/mcp_server.py`
- [ ] T306 [P] Implement `list_tasks` tool using `api/todo/routes/tasks.py` logic
- [ ] T307 [P] Implement `create_task` tool
- [ ] T308 [P] Implement `update_task` tool
- [ ] T309 [P] Implement `delete_task` tool
- [ ] T310 Verify MCP tools independently via MCP Inspector or unit tests

## Phase 3: OpenAI Agent & Orchestration

- [ ] T311 Implement Chatbot Agent using OpenAI Agents SDK in `api/todo/chatbot.py`
- [ ] T312 Connect Agent to MCP Server tools
- [ ] T313 Implement stateless message processing: fetch history from DB, run agent, save new messages
- [ ] T314 Add `POST /api/v1/chat` endpoint to FastAPI
- [ ] T315 Add `GET /api/v1/chat/history` endpoint to FastAPI

## Phase 4: Frontend Chat UI

- [ ] T316 Create `ChatWindow` component in `web/src/components/Chat/`
- [ ] T317 Implement message listing and input field
- [ ] T318 Integrate chat API with frontend `AuthContext`
- [ ] T319 Add Chat toggle/overlay to main Layout

## Phase 5: Polish & Verification

- [ ] T320 Add error handling for AI rate limits and tool failures
- [ ] T321 [P] Update README with Chatbot setup instructions
- [ ] T322 Final end-to-end testing: "Add a task to buy milk" -> Task appears in list

---

## Dependencies & Execution Order

1. **Phase 1** must be completed first to enable persistence and API access.
2. **Phase 2** (MCP) and **Phase 3** (Agent) are the core logic.
3. **Phase 4** (Frontend) can start once T314 is ready.
