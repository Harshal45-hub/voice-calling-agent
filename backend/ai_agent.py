# ai_agent.py
import openai
import os
from typing import List, Dict, Optional
from config import settings

class AIAgent:
    def __init__(self):
        self.client = openai.OpenAI(api_key=settings.OPENAI_API_KEY)
        self.conversations: Dict[str, List[Dict]] = {}
    
    async def generate_response(self, 
                              conversation_id: str,
                              user_input: str,
                              conversation_history: Optional[List[Dict]] = None,
                              context: str = "customer_service") -> str:
        
        # Initialize or get conversation history
        if conversation_id not in self.conversations:
            self.conversations[conversation_id] = []
        
        if conversation_history:
            self.conversations[conversation_id] = conversation_history
        
        # Add system prompt based on context
        system_prompts = {
            "customer_service": "You are a helpful customer service AI agent. Be friendly, professional, and solve customer issues efficiently.",
            "sales": "You are a sales AI agent. Be persuasive, informative, and help customers make purchase decisions.",
            "support": "You are a technical support AI agent. Be patient, detailed, and solve technical problems step by step.",
            "default": "You are a helpful AI assistant. Be concise and helpful."
        }
        
        system_prompt = system_prompts.get(context, system_prompts["default"])
        
        # Prepare messages
        messages = [
            {"role": "system", "content": system_prompt},
            *self.conversations[conversation_id][-6:],  # Last 6 messages for context
            {"role": "user", "content": user_input}
        ]
        
        try:
            response = self.client.chat.completions.create(
                model=settings.AI_MODEL,
                messages=messages,
                temperature=settings.AI_TEMPERATURE,
                max_tokens=settings.AI_MAX_TOKENS
            )
            
            ai_response = response.choices[0].message.content
            
            # Save to conversation history
            self.conversations[conversation_id].append({"role": "user", "content": user_input})
            self.conversations[conversation_id].append({"role": "assistant", "content": ai_response})
            
            # Keep only last 20 messages to avoid context overflow
            if len(self.conversations[conversation_id]) > 20:
                self.conversations[conversation_id] = self.conversations[conversation_id][-20:]
            
            return ai_response
            
        except Exception as e:
            print(f"OpenAI Error: {e}")
            return "I'm having trouble processing your request. Please try again."