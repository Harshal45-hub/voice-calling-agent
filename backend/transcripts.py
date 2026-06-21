# Add these imports at the top of transcripts.py
from sqlalchemy.orm import Session
from models import Transcript as TranscriptModel, CallAnalytics, get_db
from datetime import datetime
from typing import Optional, List, Dict
import json
import sqlite3
from pathlib import Path

# Then update your TranscriptManager class methods to use SQLAlchemy

class TranscriptManager:
    def __init__(self, storage_path: str = "./transcripts"):
        self.storage_path = Path(storage_path)
        self.storage_path.mkdir(exist_ok=True)
        
        # Initialize SQLite database
        self.db_path = self.storage_path / "transcripts.db"
        self._init_database()
    
    def _init_database(self):
        """Initialize SQLite database for transcripts"""
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS transcripts (
                id TEXT PRIMARY KEY,
                phone_number TEXT,
                call_type TEXT,
                start_time TIMESTAMP,
                end_time TIMESTAMP,
                duration INTEGER,
                transcript_json TEXT,
                metadata TEXT
            )
        ''')
        
        conn.commit()
        conn.close()
    
    async def save_transcript(self, conversation_id: str, conversation_data: Dict):
        """Save conversation transcript to database"""
        try:
            transcript_json = json.dumps(conversation_data.get("transcript", []), default=str)
            
            # Calculate duration
            start_time = conversation_data.get("start_time")
            end_time = datetime.now()
            duration = int((end_time - start_time).total_seconds()) if start_time else 0
            
            metadata = {
                "call_sid": conversation_data.get("call_sid"),
                "ai_model": conversation_data.get("ai_model", "gpt-4")
            }
            
            conn = sqlite3.connect(self.db_path)
            cursor = conn.cursor()
            
            cursor.execute('''
                INSERT OR REPLACE INTO transcripts 
                (id, phone_number, call_type, start_time, end_time, duration, transcript_json, metadata)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                conversation_id,
                conversation_data.get("phone_number"),
                conversation_data.get("call_type"),
                start_time,
                end_time,
                duration,
                transcript_json,
                json.dumps(metadata)
            ))
            
            conn.commit()
            conn.close()
            
            # Also save as JSON file for backup
            self._save_json_backup(conversation_id, conversation_data)
            
        except Exception as e:
            print(f"Error saving transcript: {e}")
    
    def _save_json_backup(self, conversation_id: str, conversation_data: Dict):
        """Save transcript as JSON file"""
        file_path = self.storage_path / f"{conversation_id}.json"
        
        with open(file_path, 'w') as f:
            json.dump(conversation_data, f, default=str, indent=2)
    
    def get_transcript(self, conversation_id: str) -> Optional[Dict]:
        """Retrieve transcript from database"""
        try:
            conn = sqlite3.connect(self.db_path)
            cursor = conn.cursor()
            
            cursor.execute('SELECT * FROM transcripts WHERE id = ?', (conversation_id,))
            row = cursor.fetchone()
            
            conn.close()
            
            if row:
                return {
                    "conversation_id": row[0],
                    "phone_number": row[1],
                    "call_type": row[2],
                    "start_time": row[3],
                    "end_time": row[4],
                    "duration": row[5],
                    "transcript": json.loads(row[6]),
                    "metadata": json.loads(row[7])
                }
            return None
            
        except Exception as e:
            print(f"Error retrieving transcript: {e}")
            return None
    
    def search_transcripts(self, phone_number: Optional[str] = None, 
                          date_range: Optional[tuple] = None) -> List[Dict]:
        """Search transcripts by criteria"""
        try:
            conn = sqlite3.connect(self.db_path)
            cursor = conn.cursor()
            
            query = "SELECT * FROM transcripts WHERE 1=1"
            params = []
            
            if phone_number:
                query += " AND phone_number LIKE ?"
                params.append(f"%{phone_number}%")
            
            if date_range:
                query += " AND start_time BETWEEN ? AND ?"
                params.extend(date_range)
            
            cursor.execute(query, params)
            rows = cursor.fetchall()
            conn.close()
            
            transcripts = []
            for row in rows:
                transcripts.append({
                    "conversation_id": row[0],
                    "phone_number": row[1],
                    "call_type": row[2],
                    "start_time": row[3],
                    "end_time": row[4],
                    "duration": row[5]
                })
            
            return transcripts
            
        except Exception as e:
            print(f"Error searching transcripts: {e}")
            return []