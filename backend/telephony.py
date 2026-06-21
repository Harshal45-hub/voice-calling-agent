# telephony.py
from twilio.rest import Client
from twilio.twiml.voice_response import VoiceResponse, Gather
from config import settings
import logging

logger = logging.getLogger(__name__)

class TelephonyHandler:
    def __init__(self):
        self.client = Client(
            settings.TWILIO_ACCOUNT_SID,
            settings.TWILIO_AUTH_TOKEN
        )
    
    def make_outbound_call(self, to_number: str, conversation_id: str):
        """Make an outbound call"""
        try:
            call = self.client.calls.create(
                url=f"{settings.SERVER_URL}/twilio/voice/{conversation_id}",
                to=to_number,
                from_=settings.TWILIO_PHONE_NUMBER,
                method="POST"
            )
            logger.info(f"Call initiated: {call.sid}")
            return {"call_sid": call.sid, "status": call.status}
        except Exception as e:
            logger.error(f"Error making call: {e}")
            raise
    
    def generate_inbound_twiml(self, conversation_id: str):
        """Generate TwiML for inbound calls"""
        response = VoiceResponse()
        
        # Greeting
        response.say(
            "Hello! Thank you for calling. I'm your AI assistant. How can I help you today?",
            voice="Polly.Joanna"
        )
        
        # Gather speech input
        gather = Gather(
            input="speech",
            action=f"/twilio/process-speech/{conversation_id}",
            method="POST",
            speech_timeout=3,
            speech_model="phone_call",
            enhanced=True
        )
        gather.say("Please tell me how I can assist you.", voice="Polly.Joanna")
        response.append(gather)
        
        # If no speech detected
        response.redirect(f"/twilio/process-speech/{conversation_id}")
        
        return str(response)
    
    def generate_ai_response_twiml(self, ai_response: str, next_action: str):
        """Generate TwiML with AI response"""
        response = VoiceResponse()
        
        # Say AI response
        response.say(ai_response, voice="Polly.Joanna")
        
        # Add pause
        response.pause(length=1)
        
        # Ask for next input
        gather = Gather(
            input="speech dtmf",
            action=next_action,
            method="POST",
            speech_timeout=3,
            speech_model="phone_call",
            enhanced=True,
            num_digits=1
        )
        gather.say("Is there anything else I can help you with? Press 1 to speak to a human, press 2 to end the call, or just tell me what you need.", voice="Polly.Joanna")
        response.append(gather)
        
        # If no input
        response.redirect(next_action)
        
        return str(response)
    
    def transfer_to_human(self):
        """Transfer to human agent"""
        response = VoiceResponse()
        response.say("Transferring you to a human agent. Please hold.", voice="Polly.Joanna")
        response.dial(number="+1234567890")  # Your human agent number
        return str(response)
    
    def get_call_details(self, call_sid: str):
        """Get call details"""
        try:
            call = self.client.calls(call_sid).fetch()
            return {
                "sid": call.sid,
                "status": call.status,
                "from": call.from_,
                "to": call.to,
                "duration": call.duration,
                "start_time": call.start_time.isoformat() if call.start_time else None,
                "end_time": call.end_time.isoformat() if call.end_time else None
            }
        except Exception as e:
            logger.error(f"Error getting call details: {e}")
            return {"sid": call_sid, "status": "unknown", "error": str(e)}
    
    def end_call(self, call_sid: str):
        """End a call"""
        try:
            call = self.client.calls(call_sid).update(status="completed")
            return {"status": "ended", "sid": call_sid}
        except Exception as e:
            logger.error(f"Error ending call: {e}")
            raise
    
    def send_sms(self, to_number: str, message: str):
        """Send SMS"""
        try:
            sms = self.client.messages.create(
                body=message,
                from_=settings.TWILIO_PHONE_NUMBER,
                to=to_number
            )
            return {"sid": sms.sid, "status": sms.status}
        except Exception as e:
            logger.error(f"Error sending SMS: {e}")
            raise

# For VoiceResponse if not imported
class VoiceResponse:
    def __init__(self):
        self.response = VoiceResponse()
    
    def say(self, text: str, **kwargs):
        self.response.say(text, **kwargs)
        return self
    
    def gather(self, **kwargs):
        return self.response.gather(**kwargs)
    
    def hangup(self):
        self.response.hangup()
        return self
    
    def dial(self, number: str):
        self.response.dial(number)
        return self
    
    def redirect(self, url: str):
        self.response.redirect(url)
        return self
    
    def pause(self, **kwargs):
        self.response.pause(**kwargs)
        return self
    
    def __str__(self):
        return str(self.response)