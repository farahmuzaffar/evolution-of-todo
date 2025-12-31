# Feature: AI-Powered Todo Chatbot (Phase 3)

## Phase
Phase III – AI-Powered Todo Chatbot

## Goal
Enable users to manage their todo tasks using natural language conversation
instead of traditional UI interactions.

The chatbot must interpret user intent and call existing backend APIs
to perform task operations.

## Core Principles
- No business logic duplication
- Use existing Phase-2 REST APIs
- Stateless server architecture
- OpenAI Agents SDK for logic and orchestration
- Official MCP SDK for task tools
- AI acts only as an orchestrator
- All task operations must go through MCP tools
- Database persistence for all chat interactions and history

## User Stories
- As a user, I can add a new task by chatting with the AI
- As a user, I can ask the AI to show all my tasks
- As a user, I can update a task via conversation
- As a user, I can delete a task using chat
- As a user, I can mark a task as completed using natural language
- As a user, I can see my past chat history with the assistant

## Supported Intents
- "Add a task Buy groceries"
- "Show my tasks"
- "Delete task 3"
- "Mark task 2 complete"
- "Update task 4 title to Pay bills"

## Functional Requirements
- The chatbot must accept user messages via an API endpoint
- The chatbot must analyze intent using an AI model via OpenAI Agents SDK
- The chatbot must call the correct MCP tool (via Official MCP SDK) for each intent
- The chatbot must persist all user and assistant messages to the database
- The chatbot must return a human-readable response

## Constraints
- Authentication must be respected
- User can only access their own tasks and chat history
- No direct database access from chatbot for task manipulation
- No manual task manipulation logic

## Non-Goals (Out of Scope)
- Voice commands
- Multi-language support
- Kubernetes deployment

## Success Criteria
- All basic task operations work via chat
- Chatbot responses are accurate and clear
- Chat history is successfully persisted and retrievable
- Existing Phase-2 UI and APIs remain unchanged
