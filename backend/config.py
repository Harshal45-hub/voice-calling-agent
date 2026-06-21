import os
from dotenv import load_dotenv
from typing import Optional

# Load environment variables from .env file
load_dotenv()

# ==================== API Keys ====================
OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
TWILIO_ACCOUNT_SID: str = os.getenv("TWILIO_ACCOUNT_SID", "")
TWILIO_AUTH_TOKEN: str = os.getenv("TWILIO_AUTH_TOKEN", "")
TWILIO_PHONE_NUMBER: str = os.getenv("TWILIO_PHONE_NUMBER", "")

# ==================== Server Configuration ====================
SERVER_URL: str = os.getenv("SERVER_URL", "http://localhost:8000")
FRONTEND_URL: str = os.getenv("FRONTEND_URL", "http://localhost:3000")
PORT: int = int(os.getenv("PORT", "8000"))
HOST: str = os.getenv("HOST", "0.0.0.0")

# ==================== Security ====================
SECRET_KEY: str = os.getenv("SECRET_KEY", "your-secret-key-change-this-in-production")
ALGORITHM: str = os.getenv("ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30"))

# ==================== Database ====================
DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./transcripts.db")

# ==================== AI Configuration ====================
AI_MODEL: str = os.getenv("AI_MODEL", "gpt-4")
AI_TEMPERATURE: float = float(os.getenv("AI_TEMPERATURE", "0.7"))
AI_MAX_TOKENS: int = int(os.getenv("AI_MAX_TOKENS", "1000"))
AI_SYSTEM_PROMPT: str = os.getenv("AI_SYSTEM_PROMPT", "You are a helpful AI assistant for phone conversations. Be polite, concise, and professional.")

# ==================== Speech Processing ====================
TTS_VOICE: str = os.getenv("TTS_VOICE", "alloy")  # alloy, echo, fable, onyx, nova, shimmer
STT_ENGINE: str = os.getenv("STT_ENGINE", "openai")  # openai, google, whisper
SPEECH_RECOGNITION_LANGUAGE: str = os.getenv("SPEECH_RECOGNITION_LANGUAGE", "en-US")

# ==================== Telephony Settings ====================
CALL_TIMEOUT: int = int(os.getenv("CALL_TIMEOUT", "60"))  # seconds
MAX_CALL_DURATION: int = int(os.getenv("MAX_CALL_DURATION", "3600"))  # seconds (1 hour)
RECORD_CALLS: bool = os.getenv("RECORD_CALLS", "true").lower() == "true"
ENABLE_TRANSCRIPTIONS: bool = os.getenv("ENABLE_TRANSCRIPTIONS", "true").lower() == "true"

# ==================== Application Settings ====================
LOG_LEVEL: str = os.getenv("LOG_LEVEL", "INFO")
ENVIRONMENT: str = os.getenv("ENVIRONMENT", "development")  # development, production
DEBUG: bool = os.getenv("DEBUG", "true").lower() == "true"
LOG_FILE: str = os.getenv("LOG_FILE", "logs/ai_agent.log")

# ==================== File Storage ====================
UPLOAD_FOLDER: str = os.getenv("UPLOAD_FOLDER", "./uploads")
TRANSCRIPTS_FOLDER: str = os.getenv("TRANSCRIPTS_FOLDER", "./transcripts")
RECORDINGS_FOLDER: str = os.getenv("RECORDINGS_FOLDER", "./recordings")
MAX_UPLOAD_SIZE: int = int(os.getenv("MAX_UPLOAD_SIZE", "10485760"))  # 10MB in bytes

# ==================== Rate Limiting ====================
RATE_LIMIT_PER_MINUTE: int = int(os.getenv("RATE_LIMIT_PER_MINUTE", "60"))
RATE_LIMIT_PER_HOUR: int = int(os.getenv("RATE_LIMIT_PER_HOUR", "1000"))

# ==================== Notification Settings ====================
ENABLE_EMAIL_NOTIFICATIONS: bool = os.getenv("ENABLE_EMAIL_NOTIFICATIONS", "false").lower() == "true"
ENABLE_SMS_NOTIFICATIONS: bool = os.getenv("ENABLE_SMS_NOTIFICATIONS", "false").lower() == "true"
NOTIFICATION_EMAIL: Optional[str] = os.getenv("NOTIFICATION_EMAIL")
NOTIFICATION_PHONE: Optional[str] = os.getenv("NOTIFICATION_PHONE")

# ==================== Create settings object for compatibility ====================
class Settings:
    """Settings class for easy access to all configuration variables"""
    
    def __init__(self):
        # API Keys
        self.OPENAI_API_KEY = OPENAI_API_KEY
        self.TWILIO_ACCOUNT_SID = TWILIO_ACCOUNT_SID
        self.TWILIO_AUTH_TOKEN = TWILIO_AUTH_TOKEN
        self.TWILIO_PHONE_NUMBER = TWILIO_PHONE_NUMBER
        
        # Server
        self.SERVER_URL = SERVER_URL
        self.FRONTEND_URL = FRONTEND_URL
        self.PORT = PORT
        self.HOST = HOST
        
        # Security
        self.SECRET_KEY = SECRET_KEY
        self.ALGORITHM = ALGORITHM
        self.ACCESS_TOKEN_EXPIRE_MINUTES = ACCESS_TOKEN_EXPIRE_MINUTES
        
        # Database
        self.DATABASE_URL = DATABASE_URL
        
        # AI
        self.AI_MODEL = AI_MODEL
        self.AI_TEMPERATURE = AI_TEMPERATURE
        self.AI_MAX_TOKENS = AI_MAX_TOKENS
        self.AI_SYSTEM_PROMPT = AI_SYSTEM_PROMPT
        
        # Speech
        self.TTS_VOICE = TTS_VOICE
        self.STT_ENGINE = STT_ENGINE
        self.SPEECH_RECOGNITION_LANGUAGE = SPEECH_RECOGNITION_LANGUAGE
        
        # Telephony
        self.CALL_TIMEOUT = CALL_TIMEOUT
        self.MAX_CALL_DURATION = MAX_CALL_DURATION
        self.RECORD_CALLS = RECORD_CALLS
        self.ENABLE_TRANSCRIPTIONS = ENABLE_TRANSCRIPTIONS
        
        # Application
        self.LOG_LEVEL = LOG_LEVEL
        self.ENVIRONMENT = ENVIRONMENT
        self.DEBUG = DEBUG
        self.LOG_FILE = LOG_FILE
        
        # File Storage
        self.UPLOAD_FOLDER = UPLOAD_FOLDER
        self.TRANSCRIPTS_FOLDER = TRANSCRIPTS_FOLDER
        self.RECORDINGS_FOLDER = RECORDINGS_FOLDER
        self.MAX_UPLOAD_SIZE = MAX_UPLOAD_SIZE
        
        # Rate Limiting
        self.RATE_LIMIT_PER_MINUTE = RATE_LIMIT_PER_MINUTE
        self.RATE_LIMIT_PER_HOUR = RATE_LIMIT_PER_HOUR
        
        # Notifications
        self.ENABLE_EMAIL_NOTIFICATIONS = ENABLE_EMAIL_NOTIFICATIONS
        self.ENABLE_SMS_NOTIFICATIONS = ENABLE_SMS_NOTIFICATIONS
        self.NOTIFICATION_EMAIL = NOTIFICATION_EMAIL
        self.NOTIFICATION_PHONE = NOTIFICATION_PHONE
    
    def validate(self):
        """Validate required settings"""
        errors = []
        
        if not self.OPENAI_API_KEY:
            errors.append("OPENAI_API_KEY is required")
        
        if not self.TWILIO_ACCOUNT_SID:
            errors.append("TWILIO_ACCOUNT_SID is required")
        
        if not self.TWILIO_AUTH_TOKEN:
            errors.append("TWILIO_AUTH_TOKEN is required")
        
        if not self.TWILIO_PHONE_NUMBER:
            errors.append("TWILIO_PHONE_NUMBER is required")
        
        if errors:
            raise ValueError(f"Configuration errors: {', '.join(errors)}")
        
        return True
    
    def is_development(self):
        """Check if running in development mode"""
        return self.ENVIRONMENT == "development"
    
    def is_production(self):
        """Check if running in production mode"""
        return self.ENVIRONMENT == "production"
    
    def get_database_url(self):
        """Get database URL with appropriate settings"""
        if "sqlite" in self.DATABASE_URL:
            return self.DATABASE_URL.replace("sqlite:///", "sqlite:///./")
        return self.DATABASE_URL

# Create global settings instance
settings = Settings()

# ==================== Helper Functions ====================
def print_config_summary():
    """Print configuration summary (safe version without showing secrets)"""
    print("=" * 50)
    print("AI Voice Agent Configuration Summary")
    print("=" * 50)
    
    print(f"\n🔧 Environment: {settings.ENVIRONMENT}")
    print(f"🌐 Server URL: {settings.SERVER_URL}")
    print(f"🚀 Frontend URL: {settings.FRONTEND_URL}")
    
    print(f"\n🤖 AI Settings:")
    print(f"   Model: {settings.AI_MODEL}")
    print(f"   Temperature: {settings.AI_TEMPERATURE}")
    print(f"   Max Tokens: {settings.AI_MAX_TOKENS}")
    
    print(f"\n📞 Telephony Settings:")
    print(f"   Call Timeout: {settings.CALL_TIMEOUT}s")
    print(f"   Max Duration: {settings.MAX_CALL_DURATION}s")
    print(f"   Record Calls: {'Yes' if settings.RECORD_CALLS else 'No'}")
    
    print(f"\n🗄️  Database:")
    print(f"   URL: {settings.DATABASE_URL}")
    
    print(f"\n🔐 Security Check:")
    print(f"   OpenAI API Key: {'✅ Set' if settings.OPENAI_API_KEY else '❌ Missing'}")
    print(f"   Twilio Account SID: {'✅ Set' if settings.TWILIO_ACCOUNT_SID else '❌ Missing'}")
    print(f"   Twilio Auth Token: {'✅ Set' if settings.TWILIO_AUTH_TOKEN else '❌ Missing'}")
    print(f"   Twilio Phone Number: {'✅ Set' if settings.TWILIO_PHONE_NUMBER else '❌ Missing'}")
    
    if not settings.is_production():
        print(f"\n⚠️  Warning: Running in {settings.ENVIRONMENT.upper()} mode")
        if settings.SECRET_KEY == "your-secret-key-change-this-in-production":
            print("⚠️  Using default SECRET_KEY - change this in production!")
    
    print("=" * 50)

# Initialize and validate settings on import
try:
    if settings.is_development():
        print_config_summary()
    settings.validate()
    print("✅ Configuration loaded successfully")
except ValueError as e:
    print(f"❌ Configuration error: {e}")
    if settings.is_development():
        print("Continuing in development mode...")
    else:
        raise