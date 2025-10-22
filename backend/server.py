from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path
from typing import List

from models import (
    Project, ProjectCreate, ProjectUpdate,
    Conversation, Message,
    ChatRequest, ChatResponse,
    Template, CodeGenerateRequest
)
from database import database
from ai_service import ai_service


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create the main app without a prefix
app = FastAPI(title="BuildFlow API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# Health check
@api_router.get("/")
async def root():
    return {"message": "BuildFlow API is running", "status": "healthy"}


@api_router.get("/health")
async def health_check():
    ollama_status = await ai_service.check_ollama_connection()
    return {
        "api": "healthy",
        "ollama": "connected" if ollama_status else "disconnected"
    }


# Projects endpoints
@api_router.get("/projects", response_model=List[Project])
async def get_projects():
    """Get all projects"""
    try:
        projects = await database.get_projects()
        return projects
    except Exception as e:
        logger.error(f"Error fetching projects: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@api_router.post("/projects", response_model=Project)
async def create_project(project_data: ProjectCreate):
    """Create a new project"""
    try:
        # Get template if specified
        code = ""
        if project_data.template_id:
            template = await database.get_template(project_data.template_id)
            if template:
                code = template.code
        
        # Create project
        project = Project(
            name=project_data.name,
            description=project_data.description,
            code=code
        )
        
        created_project = await database.create_project(project)
        
        # Create initial conversation
        initial_message = Message(
            role="assistant",
            content="Hi! I'm your AI assistant. Tell me what you'd like to build, and I'll help you create it."
        )
        conversation = Conversation(
            project_id=created_project.id,
            messages=[initial_message]
        )
        await database.create_conversation(conversation)
        
        return created_project
    except Exception as e:
        logger.error(f"Error creating project: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@api_router.get("/projects/{project_id}", response_model=Project)
async def get_project(project_id: str):
    """Get a specific project"""
    project = await database.get_project(project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project


@api_router.put("/projects/{project_id}", response_model=Project)
async def update_project(project_id: str, update_data: ProjectUpdate):
    """Update a project"""
    update_dict = {k: v for k, v in update_data.dict().items() if v is not None}
    
    if not update_dict:
        raise HTTPException(status_code=400, detail="No data to update")
    
    updated_project = await database.update_project(project_id, update_dict)
    if not updated_project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    return updated_project


@api_router.delete("/projects/{project_id}")
async def delete_project(project_id: str):
    """Delete a project"""
    success = await database.delete_project(project_id)
    if not success:
        raise HTTPException(status_code=404, detail="Project not found")
    return {"message": "Project deleted successfully"}


# Chat endpoints
@api_router.post("/chat", response_model=ChatResponse)
async def chat_with_ai(request: ChatRequest):
    """Send a message to AI assistant"""
    try:
        # Get project and current code
        project = await database.get_project(request.project_id)
        if not project:
            raise HTTPException(status_code=404, detail="Project not found")
        
        # Get conversation history
        conversation = await database.get_conversation(request.project_id)
        history = [msg.dict() for msg in conversation.messages] if conversation else []
        
        # Save user message
        user_message = Message(role="user", content=request.message)
        await database.add_message(request.project_id, user_message)
        
        # Get AI response
        ai_response = await ai_service.chat_with_ai(
            message=request.message,
            conversation_history=history,
            current_code=project.code
        )
        
        # Save AI message
        ai_message = Message(role="assistant", content=ai_response)
        await database.add_message(request.project_id, ai_message)
        
        return ChatResponse(
            response=ai_response,
            updated_code=None,
            suggestions=None
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in chat: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@api_router.get("/chat/history/{project_id}")
async def get_chat_history(project_id: str):
    """Get chat history for a project"""
    conversation = await database.get_conversation(project_id)
    if not conversation:
        return {"messages": []}
    return {"messages": conversation.messages}


# Code endpoints
@api_router.get("/code/{project_id}")
async def get_code(project_id: str):
    """Get current code for a project"""
    project = await database.get_project(project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return {"code": project.code}


@api_router.put("/code/{project_id}")
async def update_code(project_id: str, code_data: dict):
    """Update code for a project"""
    code = code_data.get("code", "")
    updated_project = await database.update_project(project_id, {"code": code})
    if not updated_project:
        raise HTTPException(status_code=404, detail="Project not found")
    return {"message": "Code updated successfully", "code": updated_project.code}


@api_router.post("/code/generate")
async def generate_code(request: CodeGenerateRequest):
    """Generate code from a prompt"""
    try:
        code = await ai_service.generate_code(request.prompt, request.context)
        return {"code": code}
    except Exception as e:
        logger.error(f"Error generating code: {e}")
        raise HTTPException(status_code=500, detail=str(e))


# Templates endpoints
@api_router.get("/templates", response_model=List[Template])
async def get_templates():
    """Get all templates"""
    try:
        templates = await database.get_templates()
        return templates
    except Exception as e:
        logger.error(f"Error fetching templates: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@api_router.get("/templates/{template_id}", response_model=Template)
async def get_template(template_id: str):
    """Get a specific template"""
    template = await database.get_template(template_id)
    if not template:
        raise HTTPException(status_code=404, detail="Template not found")
    return template


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def startup_event():
    """Initialize database with default data"""
    logger.info("Starting BuildFlow API...")
    database.initialize()
    await database.initialize_templates()
    logger.info("Database initialized")


@app.on_event("shutdown")
async def shutdown_event():
    """Cleanup on shutdown"""
    logger.info("Shutting down BuildFlow API...")
    database.client.close()