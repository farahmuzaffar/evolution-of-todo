from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from todo.auth import require_current_user
from todo.chatbot import process_chat, get_chat_history

router = APIRouter(prefix="/chat", tags=["chat"])

class ChatRequest(BaseModel):
    message: str
    session_id: str = "default"

class ChatMessageResponse(BaseModel):
    role: str
    content: str

@router.post("/", response_model=str)
async def chat(
    request: ChatRequest,
    current_user: dict = Depends(require_current_user)
):
    """Send a message to the chatbot."""
    # current_user is a dict from JWT payload, contains 'sub' (user_id)
    user_id = current_user.get("sub")
    if not user_id:
        raise HTTPException(status_code=401, detail="Invalid token")

    try:
        response = await process_chat(
            session_id=request.session_id,
            user_id=user_id,
            user_message=request.message
        )
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/history/{session_id}", response_model=List[ChatMessageResponse])
async def history(
    session_id: str,
    current_user: dict = Depends(require_current_user)
):
    """Get chat history for a session."""
    user_id = current_user.get("sub")
    if not user_id:
        raise HTTPException(status_code=401, detail="Invalid token")
    return get_chat_history(session_id, user_id)
