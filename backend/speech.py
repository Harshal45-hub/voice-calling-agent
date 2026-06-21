import openai
import speech_recognition as sr
from pydub import AudioSegment
from io import BytesIO
import base64
import tempfile
import os
from config import OPENAI_API_KEY, TTS_VOICE, STT_ENGINE

class SpeechProcessor:
    def __init__(self):
        self.openai_client = openai.OpenAI(api_key=OPENAI_API_KEY)
        self.recognizer = sr.Recognizer()
    
    async def speech_to_text(self, audio_data: bytes) -> str:
        """Convert speech audio to text"""
        
        if STT_ENGINE == "openai":
            return await self._openai_stt(audio_data)
        else:
            return await self._google_stt(audio_data)
    
    async def _openai_stt(self, audio_data: bytes) -> str:
        """Use OpenAI Whisper for speech recognition"""
        try:
            # Save audio to temporary file
            with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp_file:
                tmp_file.write(audio_data)
                tmp_file.flush()
                
                with open(tmp_file.name, "rb") as audio_file:
                    transcript = self.openai_client.audio.transcriptions.create(
                        model="whisper-1",
                        file=audio_file
                    )
                
                os.unlink(tmp_file.name)
                return transcript.text
                
        except Exception as e:
            print(f"OpenAI STT Error: {e}")
            return ""
    
    async def _google_stt(self, audio_data: bytes) -> str:
        """Use Google Speech Recognition"""
        try:
            audio = AudioSegment.from_file(BytesIO(audio_data))
            
            # Convert to WAV
            wav_data = BytesIO()
            audio.export(wav_data, format="wav")
            wav_data.seek(0)
            
            with sr.AudioFile(wav_data) as source:
                audio_content = self.recognizer.record(source)
                text = self.recognizer.recognize_google(audio_content)
                return text
                
        except Exception as e:
            print(f"Google STT Error: {e}")
            return ""
    
    async def text_to_speech(self, text: str) -> str:
        """Convert text to speech and return base64 audio"""
        try:
            response = self.openai_client.audio.speech.create(
                model="tts-1",
                voice=TTS_VOICE,
                input=text
            )
            
            # Convert to base64 for web transmission
            audio_bytes = response.content
            audio_base64 = base64.b64encode(audio_bytes).decode('utf-8')
            
            return audio_base64
            
        except Exception as e:
            print(f"TTS Error: {e}")
            return ""