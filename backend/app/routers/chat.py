import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.models import ConversationLog
from app.schemas import ChatRequest, ChatResponse
from app.services.ollama_client import chat as ollama_chat, list_models

router = APIRouter()


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest, db: AsyncSession = Depends(get_db)):
    session_id = request.session_id or str(uuid.uuid4())

    try:
        response_text, response_time_ms = await ollama_chat(
            model=request.model,
            user_message=request.message,
            system_prompt=request.system_prompt or None,
        )
    except Exception as e:
        raise HTTPException(status_code=503, detail=f"Ollama unreachable: {e}")

    log = ConversationLog(
        session_id=session_id,
        model=request.model,
        system_prompt=request.system_prompt or None,
        user_message=request.message,
        assistant_response=response_text,
        response_time_ms=response_time_ms,
    )
    db.add(log)
    await db.commit()
    await db.refresh(log)

    return ChatResponse(
        response=response_text,
        model=request.model,
        response_time_ms=response_time_ms,
        log_id=log.id,
        session_id=session_id,
    )


@router.get("/models")
async def models():
    return await list_models()
