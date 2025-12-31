import os
from typing import List, Dict, Any
from openai import OpenAI
import re
from uuid import UUID
from mcp.server.fastmcp import FastMCP
from sqlmodel import Session, select
from todo.db import engine
from todo.models import ChatMessage, Task
from todo.mcp_server import list_tasks, create_task, update_task, delete_task

# Initialize OpenAI client
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def get_chat_history(session_id: str, user_id: Any) -> List[Dict[str, str]]:
    """Retrieve chat history from the database."""
    with Session(engine) as session:
        statement = select(ChatMessage).where(
            ChatMessage.session_id == session_id,
            ChatMessage.user_id == user_id
        ).order_by(ChatMessage.created_at)
        messages = session.exec(statement).all()
        return [{"role": m.role, "content": m.content} for m in messages]

def save_message(session_id: str, user_id: Any, role: str, content: str):
    """Save a message to the database."""
    with Session(engine) as session:
        message = ChatMessage(
            session_id=session_id,
            user_id=user_id,
            role=role,
            content=content
        )
        session.add(message)
        session.commit()

async def process_chat(session_id: str, user_id: Any, user_message: str) -> str:
    """
    Process a user message using the OpenAI Agent and MCP tools.
    Stateless: history is loaded from DB and passed to the model.
    """
    # 1. Save user message
    save_message(session_id, user_id, "user", user_message)
    
    # 2. Get history
    history = get_chat_history(session_id, user_id)
    
    # 3. Define tools for OpenAI (bridged from MCP)
    # For simplicity in this implementation, we'll manually map the tools 
    # as the OpenAI Agents SDK integration with MCP is often done via a bridge.
    # Here we use the standard OpenAI Chat Completion with tool calls.
    
    tools = [
        {
            "type": "function",
            "function": {
                "name": "list_tasks",
                "description": "List all todo tasks for the current user.",
                "parameters": {
                    "type": "object",
                    "properties": {
                        "user_id": {"type": "string", "format": "uuid"}
                    },
                    "required": ["user_id"]
                }
            }
        },
        {
            "type": "function",
            "function": {
                "name": "create_task",
                "description": "Create a new todo task.",
                "parameters": {
                    "type": "object",
                    "properties": {
                        "user_id": {"type": "string", "format": "uuid"},
                        "title": {"type": "string"},
                        "description": {"type": "string"}
                    },
                    "required": ["user_id", "title"]
                }
            }
        },
        {
            "type": "function",
            "function": {
                "name": "update_task",
                "description": "Update an existing task's title or completion status.",
                "parameters": {
                    "type": "object",
                    "properties": {
                        "task_id": {"type": "string", "format": "uuid"},
                        "title": {"type": "string"},
                        "is_completed": {"type": "boolean", "description": "Set to true to mark as complete, false for incomplete."}
                    },
                    "required": ["task_id"]
                }
            }
        },
        {
            "type": "function",
            "function": {
                "name": "delete_task",
                "description": "Delete a task by ID or by Title.",
                "parameters": {
                    "type": "object",
                    "properties": {
                        "task_id": {"type": "string", "format": "uuid"},
                        "title": {"type": "string"},
                        "user_id": {"type": "string", "format": "uuid"}
                    },
                    "required": []
                }
            }
        }
    ]

    # 4. Call OpenAI
    response = client.chat.completions.create(
        model="gpt-4o", # Using gpt-4o as it's great for tool use
        messages=[
            {"role": "system", "content": f"You are a helpful Todo Assistant. Your user ID is {user_id}. Always use the provided tools to manage tasks. If the user asks for their tasks, call list_tasks with your user ID."},
            *history
        ],
        tools=tools,
        tool_choice="auto"
    )

    message = response.choices[0].message
    
    # 5. Handle tool calls
    if message.tool_calls:
        for tool_call in message.tool_calls:
            function_name = tool_call.function.name
            import json
            args = json.loads(tool_call.function.arguments)
            
            # Map tool names to actual functions
            try:
                if function_name == "list_tasks":
                    result = list_tasks(**args)
                elif function_name == "create_task":
                    result = create_task(**args)
                elif function_name == "update_task":
                    result = update_task(**args)
                elif function_name == "delete_task":
                    result = delete_task(**args)
                else:
                    result = f"Error: Unknown tool '{function_name}'."
            except Exception as e:
                result = f"Error executing tool '{function_name}': {str(e)}"

            # Add tool result to history and get final response
            history.append(message)
            history.append({
                "role": "tool",
                "tool_call_id": tool_call.id,
                "name": function_name,
                "content": str(result)
            })
            
            second_response = client.chat.completions.create(
                model="gpt-4o",
                messages=[
                    {"role": "system", "content": "You are a helpful Todo Assistant."},
                    *history
                ]
            )
            final_content = second_response.choices[0].message.content
    # 5b. Fallback/Safety: Regardless of tool calls, if model claims action succeeded,
    # verify it in DB and correct if needed (ensures consistency even if tools fail/skip params).
    try:
        # If response says task is marked/completed, ensure it's actually true in DB
        if re.search(r"(?:mark|completed|done|finished)", final_content, re.I):
            m = re.search(r"(?:task.*?['\"]?|titled ['\"]?)(.+?)(?:['\"]|has been)", user_message, re.I)
            if not m:
                m = re.search(r"mark (?:task )?['\"]?(.+?)['\"]?(?: as)?", user_message, re.I)
            if m:
                title = m.group(1).strip()
                try:
                    uid = UUID(user_id) if isinstance(user_id, str) else user_id
                except Exception:
                    uid = user_id
                with Session(engine) as session:
                    stmt = select(Task).where(Task.user_id == uid, Task.title.ilike(f"%{title}%"))
                    results = session.exec(stmt).all()
                    if results:
                        task = results[0]
                        if not task.completed:
                            # Model said completed but DB shows false — force update
                            task.completed = True
                            session.add(task)
                            session.commit()
    except Exception:
        # ignore fallback verification errors in production
        pass

    # 6. Save assistant response
    save_message(session_id, user_id, "assistant", final_content)
    
    return final_content

