from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class ChatRequest(BaseModel):
    message: str
    system_prompt: Optional[str] = None
    model: str = "llama3"
    session_id: Optional[str] = None


class ChatResponse(BaseModel):
    response: str
    model: str
    response_time_ms: int
    log_id: int
    session_id: str


class LogEntry(BaseModel):
    id: int
    session_id: Optional[str]
    model: str
    system_prompt: Optional[str]
    user_message: str
    assistant_response: str
    response_time_ms: int
    created_at: datetime

    model_config = {"from_attributes": True}
