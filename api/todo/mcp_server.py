# api\todo\mcp_server.py

import os
from typing import Optional
from uuid import UUID
from mcp.server.fastmcp import FastMCP
from sqlmodel import Session, select
from todo.db import engine
from todo.models import Task

# Initialize FastMCP server
mcp = FastMCP("TodoManager")

@mcp.tool()
def list_tasks(user_id: UUID) -> str:
    """
    List all todo tasks for a given user.
    Args:
        user_id: The unique identifier of the user.
    """
    if isinstance(user_id, str):
        try:
            user_id = UUID(user_id)
        except ValueError:
            return "Error: Invalid user_id format."

    with Session(engine) as session:
        statement = select(Task).where(Task.user_id == user_id)
        tasks = session.exec(statement).all()
        if not tasks:
            return "No tasks found for this user."
        return "\n".join([f"[{'X' if t.completed else ' '}] ID: {t.id} | Title: {t.title}" for t in tasks])

@mcp.tool()
def create_task(user_id: UUID, title: str, description: Optional[str] = None) -> str:
    """
    Create a new todo task.
    Args:
        user_id: The unique identifier of the user.
        title: The title of the task.
        description: An optional detailed description.
    """
    if isinstance(user_id, str):
        try:
            user_id = UUID(user_id)
        except ValueError:
            return "Error: Invalid user_id format."

    with Session(engine) as session:
        task = Task(user_id=user_id, title=title, description=description)
        session.add(task)
        session.commit()
        session.refresh(task)
        return f"Created task '{task.title}' with ID: {task.id}"

@mcp.tool()
def update_task(task_id: UUID, title: Optional[str] = None, is_completed: Optional[bool] = None) -> str:
    """
    Update an existing task's title or completion status.
    Args:
        task_id: The unique identifier of the task to update.
        title: The new title (optional).
        is_completed: Whether the task is finished (optional).
    """
    if isinstance(task_id, str):
        try:
            task_id = UUID(task_id)
        except ValueError:
            return "Error: Invalid task_id format."

    with Session(engine) as session:
        task = session.get(Task, task_id)
        if not task:
            return f"Error: Task with ID {task_id} not found."
        
        if title is not None:
            task.title = title
        if is_completed is not None:
            task.completed = is_completed
            
        session.add(task)
        session.commit()
        return f"Successfully updated task {task_id}."

@mcp.tool()
def delete_task(task_id: Optional[UUID] = None, title: Optional[str] = None, user_id: Optional[UUID] = None) -> str:
    """
    Delete a task from the system by ID or by title.
    Args:
        task_id: The unique identifier of the task to delete (preferred).
        title: The title of the task to delete (must provide user_id).
        user_id: The user ID, required if deleting by title.
    """
    if task_id and isinstance(task_id, str):
        try:
            task_id = UUID(task_id)
        except ValueError:
            return "Error: Invalid task_id format."
    
    if user_id and isinstance(user_id, str):
        try:
            user_id = UUID(user_id)
        except ValueError:
            return "Error: Invalid user_id format."

    with Session(engine) as session:
        if task_id:
            task = session.get(Task, task_id)
            if not task:
                return f"Error: Task with ID {task_id} not found."
            session.delete(task)
            session.commit()
            return f"Successfully deleted task {task_id}."
        
        if title and user_id:
            # Find task by title for this user
            statement = select(Task).where(Task.user_id == user_id, Task.title == title)
            tasks = session.exec(statement).all()
            if not tasks:
                return f"Error: No task found with title '{title}' for this user."
            if len(tasks) > 1:
                # Optional: Handle ambiguity, here we'll just delete the first one found
                pass
            
            task_to_delete = tasks[0]
            deleted_id = task_to_delete.id
            session.delete(task_to_delete)
            session.commit()
            return f"Successfully deleted task '{title}' (ID: {deleted_id})."
            
        return "Error: Must provide either task_id or (title and user_id)."
