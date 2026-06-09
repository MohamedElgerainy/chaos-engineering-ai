from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func
from app.database import Base


class ConversationLog(Base):
    __tablename__ = "conversation_logs"

    id = Column(Integer, primary_key=True)
    session_id = Column(String, index=True)
    model = Column(String)
    system_prompt = Column(Text, nullable=True)
    user_message = Column(Text)
    assistant_response = Column(Text)
    response_time_ms = Column(Integer)
    created_at = Column(DateTime, server_default=func.now())
