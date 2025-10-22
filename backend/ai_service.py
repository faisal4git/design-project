import os
from typing import Optional, List, Dict
import ollama
from langchain.prompts import ChatPromptTemplate
from langchain.schema import HumanMessage, AIMessage, SystemMessage
import logging

logger = logging.getLogger(__name__)


class AIService:
    def __init__(self):
        self.model = "llama3.2"  # Default Ollama model
        self.ollama_host = os.getenv("OLLAMA_HOST", "http://localhost:11434")
        
        # System prompts
        self.code_generation_prompt = """You are an expert React developer assistant. 
You help users build modern web applications using React, Tailwind CSS, and shadcn/ui components.
When generating code:
- Use functional components with hooks
- Use Tailwind CSS for styling
- Use shadcn/ui components when appropriate
- Write clean, production-ready code
- Include proper error handling
- Add helpful comments

Respond in a friendly, helpful manner."""

    async def check_ollama_connection(self) -> bool:
        """Check if Ollama is running and accessible"""
        try:
            ollama.list()
            return True
        except Exception as e:
            logger.error(f"Ollama connection failed: {e}")
            return False

    async def chat_with_ai(self, message: str, conversation_history: List[Dict] = None, current_code: str = None) -> str:
        """Chat with AI assistant using Ollama"""
        try:
            # Build conversation context
            messages = []
            
            # Add system prompt
            system_content = self.code_generation_prompt
            if current_code:
                system_content += f"\n\nCurrent project code:\n```javascript\n{current_code}\n```"
            
            messages.append({"role": "system", "content": system_content})
            
            # Add conversation history
            if conversation_history:
                for msg in conversation_history[-5:]:  # Keep last 5 messages for context
                    messages.append({
                        "role": msg.get("role"),
                        "content": msg.get("content")
                    })
            
            # Add current message
            messages.append({"role": "user", "content": message})
            
            # Call Ollama
            response = ollama.chat(
                model=self.model,
                messages=messages
            )
            
            return response['message']['content']
            
        except Exception as e:
            logger.error(f"AI chat error: {e}")
            # Fallback responses
            return self._get_fallback_response(message)

    async def generate_code(self, prompt: str, context: Optional[str] = None) -> str:
        """Generate React code based on prompt"""
        try:
            system_prompt = """You are a code generation expert. Generate clean, production-ready React code.
Use Tailwind CSS for styling. Only return the code, no explanations."""
            
            if context:
                system_prompt += f"\n\nContext: {context}"
            
            messages = [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": prompt}
            ]
            
            response = ollama.chat(
                model=self.model,
                messages=messages
            )
            
            return response['message']['content']
            
        except Exception as e:
            logger.error(f"Code generation error: {e}")
            return self._get_default_code()

    def _get_fallback_response(self, message: str) -> str:
        """Fallback responses when AI is unavailable"""
        message_lower = message.lower()
        
        if any(word in message_lower for word in ['create', 'build', 'make']):
            return "I'll help you build that! However, I'm currently unable to connect to the AI service. Please ensure Ollama is running with 'ollama serve' and try again."
        elif any(word in message_lower for word in ['button', 'component']):
            return "I can help you create that component. However, I need the AI service to be running. Please start Ollama with 'ollama serve'."
        elif any(word in message_lower for word in ['color', 'style', 'design']):
            return "I'd love to help with the styling! Please make sure Ollama is running so I can assist you better."
        else:
            return "I'm here to help! However, I'm currently unable to connect to the AI service. Please ensure Ollama is running with 'ollama serve' and the model is downloaded."

    def _get_default_code(self) -> str:
        """Default code template"""
        return """import React from 'react';
import { Button } from './components/ui/button';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">
          Welcome to BuildFlow
        </h1>
        <p className="text-gray-400 mb-8">
          Start building your application
        </p>
        <Button className="bg-emerald-500 hover:bg-emerald-600">
          Get Started
        </Button>
      </div>
    </div>
  );
}

export default App;"""


# Singleton instance
ai_service = AIService()