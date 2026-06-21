from sqlalchemy import create_engine, Column, String, Integer, DateTime, Text, Boolean, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship
from datetime import datetime
import json
from typing import Optional

from config import settings

# Database setup
engine = create_engine(settings.DATABASE_URL, connect_args={"check_same_thread": False} if "sqlite" in settings.DATABASE_URL else {})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class User(Base):
    """User model for authentication (optional)"""
    __tablename__ = "users"
    
    id = Column(String, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Transcript(Base):
    """Main transcript model for storing call conversations"""
    __tablename__ = "transcripts"
    
    id = Column(String, primary_key=True, index=True)
    call_sid = Column(String, index=True)  # Twilio Call SID
    conversation_id = Column(String, unique=True, index=True)
    phone_number = Column(String, index=True)
    call_type = Column(String)  # "inbound" or "outbound"
    start_time = Column(DateTime, default=datetime.utcnow)
    end_time = Column(DateTime)
    duration = Column(Integer)  # in seconds
    status = Column(String, default="completed")  # initiated, in-progress, completed, failed
    ai_model = Column(String, default="gpt-4")
    ai_personality = Column(String, default="professional")
    purpose = Column(String, default="customer_service")
    
    # JSON fields for storing structured data
    transcript_json = Column(Text)
    metadata_json = Column(Text)
    recording_url = Column(String, nullable=True)
    
    # Analytics fields
    sentiment_score = Column(Integer, nullable=True)  # -10 to 10
    call_quality_score = Column(Integer, nullable=True)  # 1-10
    issues_identified = Column(Text, nullable=True)  # JSON array of issues
    follow_up_required = Column(Boolean, default=False)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        """Convert model to dictionary"""
        return {
            "id": self.id,
            "call_sid": self.call_sid,
            "conversation_id": self.conversation_id,
            "phone_number": self.phone_number,
            "call_type": self.call_type,
            "start_time": self.start_time.isoformat() if self.start_time else None,
            "end_time": self.end_time.isoformat() if self.end_time else None,
            "duration": self.duration,
            "status": self.status,
            "ai_model": self.ai_model,
            "ai_personality": self.ai_personality,
            "purpose": self.purpose,
            "transcript": json.loads(self.transcript_json) if self.transcript_json else [],
            "metadata": json.loads(self.metadata_json) if self.metadata_json else {},
            "recording_url": self.recording_url,
            "sentiment_score": self.sentiment_score,
            "call_quality_score": self.call_quality_score,
            "issues_identified": json.loads(self.issues_identified) if self.issues_identified else [],
            "follow_up_required": self.follow_up_required,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None
        }

class CallAnalytics(Base):
    """Analytics data for calls"""
    __tablename__ = "call_analytics"
    
    id = Column(String, primary_key=True, index=True)
    call_sid = Column(String, ForeignKey("transcripts.call_sid"), index=True)
    total_talk_time = Column(Integer)  # in seconds
    user_talk_time = Column(Integer)  # in seconds
    ai_talk_time = Column(Integer)  # in seconds
    silence_time = Column(Integer)  # in seconds
    interruptions = Column(Integer)  # number of interruptions
    word_count = Column(Integer)
    sentiment_timeline = Column(Text)  # JSON array of sentiment over time
    keywords = Column(Text)  # JSON array of keywords
    topics = Column(Text)  # JSON array of topics discussed
    created_at = Column(DateTime, default=datetime.utcnow)
    
    transcript = relationship("Transcript", backref="analytics")

class APILog(Base):
    """Log API requests and responses"""
    __tablename__ = "api_logs"
    
    id = Column(String, primary_key=True, index=True)
    endpoint = Column(String, index=True)
    method = Column(String)
    status_code = Column(Integer)
    request_data = Column(Text, nullable=True)
    response_data = Column(Text, nullable=True)
    ip_address = Column(String, nullable=True)
    user_agent = Column(Text, nullable=True)
    duration_ms = Column(Integer)  # request duration in milliseconds
    error_message = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class SystemSettings(Base):
    """System settings storage"""
    __tablename__ = "system_settings"
    
    id = Column(String, primary_key=True, index=True)
    setting_key = Column(String, unique=True, index=True)
    setting_value = Column(Text)
    setting_type = Column(String)  # string, number, boolean, json
    category = Column(String)  # api, ai, calls, notifications, etc.
    description = Column(Text, nullable=True)
    is_encrypted = Column(Boolean, default=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    updated_by = Column(String, nullable=True)

class Notification(Base):
    """System notifications"""
    __tablename__ = "notifications"
    
    id = Column(String, primary_key=True, index=True)
    type = Column(String)  # call_completed, error, warning, info
    title = Column(String)
    message = Column(Text)
    data = Column(Text, nullable=True)  # JSON data
    is_read = Column(Boolean, default=False)
    priority = Column(String, default="medium")  # low, medium, high, critical
    created_at = Column(DateTime, default=datetime.utcnow)
    read_at = Column(DateTime, nullable=True)

# Dependency for FastAPI
def get_db():
    """Database dependency for FastAPI"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Create tables
def create_tables():
    """Create all database tables"""
    Base.metadata.create_all(bind=engine)

def init_database():
    """Initialize database with default data"""
    db = SessionLocal()
    try:
        # Create tables
        create_tables()
        
        # Add default settings if they don't exist
        default_settings = [
            {
                "setting_key": "ai_model",
                "setting_value": "gpt-4",
                "setting_type": "string",
                "category": "ai",
                "description": "Default AI model to use"
            },
            {
                "setting_key": "ai_temperature",
                "setting_value": "0.7",
                "setting_type": "number",
                "category": "ai",
                "description": "AI temperature setting"
            },
            {
                "setting_key": "call_timeout",
                "setting_value": "30",
                "setting_type": "number",
                "category": "calls",
                "description": "Call timeout in seconds"
            },
            {
                "setting_key": "record_calls",
                "setting_value": "true",
                "setting_type": "boolean",
                "category": "calls",
                "description": "Whether to record calls"
            }
        ]
        
        for setting in default_settings:
            existing = db.query(SystemSettings).filter(
                SystemSettings.setting_key == setting["setting_key"]
            ).first()
            
            if not existing:
                db_setting = SystemSettings(**setting)
                db.add(db_setting)
        
        db.commit()
        print("Database initialized successfully")
        
    except Exception as e:
        db.rollback()
        print(f"Error initializing database: {e}")
        raise
    finally:
        db.close()

# Run initialization if this file is executed directly
if __name__ == "__main__":
    init_database()
    print("Database setup complete!")