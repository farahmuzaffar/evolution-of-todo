<!--
Sync Impact Report:
Version change: 1.0.0 -> 1.1.0
Modified principles:
  - Strict Spec-Driven Development
  - No Manual Coding
  - Python Console App Only (Phase I only)
  - In-Memory Storage (Phase I only)
  - Clean Modular Code
  - Python 3.13+
Added sections:
  - Technical Constraints (Phase II/III)
  - Success Criteria
  - Phase 3 Rules
Removed sections: None
Templates requiring updates:
  - .specify/templates/plan-template.md: ✅ updated
  - .specify/templates/spec-template.md: ✅ updated
  - .specify/templates/tasks-template.md: ✅ updated
  - .specify/templates/commands/*.md: ✅ updated
Follow-up TODOs: None
-->
# Hackathon II – Phase I Todo In-Memory Console App Constitution

## Core Principles

### Strict Spec-Driven Development
All development must adhere strictly to the feature specification and architectural plan. No manual coding or ad-hoc implementation is permitted.

### No Manual Coding
All code must be generated or modified through automated tools or agents, ensuring consistency and adherence to architectural principles.

### Python Console App Only
The application must be implemented as a Python console application. No graphical user interfaces (GUIs) or web-based interfaces are allowed.

### In-Memory Storage
All data must be stored in-memory during application execution. No persistent storage mechanisms like databases or file systems are permitted.

### Clean Modular Code
The codebase must be structured into clean, modular components with clear separation of concerns, promoting readability, maintainability, and testability.

### Python 3.13+
The application must be developed using Python version 3.13 or higher, leveraging modern Python features and best practices.

## Technical Constraints

No Database (NoDB): The application must not use any external or embedded database systems for data persistence.
No Web Frameworks: The application must not utilize any web frameworks (e.g., Flask, Django) for its implementation.
No File Storage: The application must not read from or write to the file system for data storage.

## Success Criteria

User can Add Tasks: The application must allow users to add new tasks with a description.
User can View Tasks: The application must allow users to view a list of all current tasks.
User can Update Tasks: The application must allow users to modify existing tasks.
User can Delete Tasks: The application must allow users to remove tasks from the list.
User can Mark Tasks Complete/Incomplete: The application must allow users to change the completion status of a task.

## Phase 3 Rules

### AI-Powered Chatbot
The system will evolve into an AI-powered chatbot interface.

### Stateless Server Architecture
The server architecture must be stateless, supporting scalable interactions.

### OpenAI Agents SDK
Application logic and orchestration must utilize the OpenAI Agents SDK.

### Official MCP SDK
Tools and capabilities must be exposed via the Official Model Context Protocol (MCP) SDK.

### Database Persistence
All chat interactions and history must be persisted to a durable database.

## Governance

All changes to this constitution require a formal amendment process, documented with rationale and impact analysis.
Compliance with these principles will be reviewed during every major development milestone and code review.

**Version**: 1.0.0 | **Ratified**: 2025-12-24 | **Last Amended**: 2025-12-24
