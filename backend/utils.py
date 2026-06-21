import logging
import json
import os
import re
import hashlib
import uuid
from datetime import datetime, timedelta
from typing import Dict, List, Optional, Any, Union
from pathlib import Path
import base64
import tempfile

# Setup logging
logger = logging.getLogger(__name__)

class PhoneNumberUtils:
    """Utilities for phone number handling"""
    
    @staticmethod
    def normalize_phone_number(phone: str) -> str:
        digits = ''.join(filter(str.isdigit, phone))
        if not digits:
            raise ValueError("Invalid phone number: no digits found")
        
        if digits.startswith('1') and len(digits) == 11:
            return f"+{digits}"
        elif len(digits) == 10:
            return f"+1{digits}"
        elif len(digits) > 10:
            return f"+{digits}"
        else:
            raise ValueError(f"Invalid phone number length: {len(digits)} digits")
    
    @staticmethod
    def validate_phone_number(phone: str) -> bool:
        try:
            normalized = PhoneNumberUtils.normalize_phone_number(phone)
            pattern = r'^\+[1-9]\d{1,14}$'
            return bool(re.match(pattern, normalized))
        except:
            return False

class CallUtils:
    """Utilities specific to call handling"""
    
    @staticmethod
    def generate_conversation_id(phone_number: str) -> str:
        timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
        phone_hash = hashlib.md5(phone_number.encode()).hexdigest()[:8]
        return f"conv_{timestamp}_{phone_hash}"
    
    @staticmethod
    def calculate_call_cost(duration_seconds: int, rate_per_minute: float = 0.02) -> float:
        minutes = duration_seconds / 60
        return round(minutes * rate_per_minute, 4)
    
    @staticmethod
    def format_call_duration(seconds: int) -> str:
        if seconds < 60:
            return f"{seconds}s"
        
        minutes, seconds = divmod(seconds, 60)
        if minutes < 60:
            return f"{minutes}m {seconds}s"
        
        hours, minutes = divmod(minutes, 60)
        return f"{hours}h {minutes}m {seconds}s"

class ErrorHandler:
    """Centralized error handling utilities"""
    
    @staticmethod
    def handle_api_error(error: Exception, context: str = "") -> Dict:
        logger.error(f"API Error [{context}]: {str(error)}")
        
        error_map = {
            "openai": "AI service is currently unavailable",
            "twilio": "Phone service error",
            "database": "Database connection error",
            "audio": "Audio processing error",
            "validation": "Invalid input data"
        }
        
        error_type = "unknown"
        error_message = str(error)
        
        for key, message in error_map.items():
            if key in error_message.lower():
                error_type = key
                break
        
        return {
            "success": False,
            "error": error_map.get(error_type, "An unexpected error occurred"),
            "details": error_message,
            "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }

# Create instances for easy import
phone_utils = PhoneNumberUtils()
call_utils = CallUtils()
error_handler = ErrorHandler()

# For backward compatibility
def format_phone_number(phone: str) -> str:
    return phone_utils.normalize_phone_number(phone)

def validate_phone_number(phone: str) -> bool:
    return phone_utils.validate_phone_number(phone)

# Add these functions that are used in main.py
def save_json(data: Dict, filepath: str, indent: int = 2):
    """Save dictionary as JSON file"""
    with open(filepath, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=indent, default=str, ensure_ascii=False)

def load_json(filepath: str) -> Dict:
    """Load JSON file as dictionary"""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        return {}
    except json.JSONDecodeError as e:
        logger.error(f"JSON decode error in {filepath}: {e}")
        return {}