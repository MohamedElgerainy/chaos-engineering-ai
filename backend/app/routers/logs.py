from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete
from app.database import get_db
from app.models import ConversationLog
from app.schemas import LogEntry

router = APIRouter()


@router.get("/logs", response_model=list[LogEntry])
async def get_logs(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(ConversationLog).order_by(ConversationLog.created_at.desc()).limit(200)
    )
    return result.scalars().all()


@router.delete("/logs")
async def clear_logs(db: AsyncSession = Depends(get_db)):
    await db.execute(delete(ConversationLog))
    await db.commit()
    return {"cleared": True}
