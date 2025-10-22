from motor.motor_asyncio import AsyncIOMotorClient
import os
from typing import List, Optional
from models import Project, Conversation, Template, Message
from datetime import datetime
import logging

logger = logging.getLogger(__name__)


class Database:
    def __init__(self):
        self.client = None
        self.db = None
        self.projects = None
        self.conversations = None
        self.templates = None
    
    def initialize(self):
        \"\"\"Initialize database connection\"\"\"
        self.client = AsyncIOMotorClient(os.environ.get('MONGO_URL'))
        self.db = self.client[os.environ.get('DB_NAME', 'buildflow')]
        self.projects = self.db.projects
        self.conversations = self.db.conversations
        self.templates = self.db.templates

    async def initialize_templates(self):
        """Initialize default templates if they don't exist"""
        count = await self.templates.count_documents({})
        if count == 0:
            default_templates = [
                {
                    "id": "t1",
                    "name": "SaaS Landing",
                    "description": "Modern landing page for SaaS products",
                    "thumbnail": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
                    "code": """import React from 'react';
import { Button } from './components/ui/button';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">SaaS Product</h1>
          <Button>Get Started</Button>
        </nav>
      </header>
      <main className="container mx-auto px-4 py-20">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-white mb-6">
            Build Amazing Products
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Transform your ideas into reality
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;""",
                    "created_at": datetime.utcnow()
                },
                {
                    "id": "t2",
                    "name": "Dashboard",
                    "description": "Admin dashboard with charts and tables",
                    "thumbnail": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
                    "code": """import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 p-8">
      <h1 className="text-3xl font-bold text-white mb-8">Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Total Users</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">1,234</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default App;""",
                    "created_at": datetime.utcnow()
                }
            ]
            await self.templates.insert_many(default_templates)
            logger.info("Default templates initialized")

    # Projects
    async def create_project(self, project: Project) -> Project:
        result = await self.projects.insert_one(project.dict())
        return project

    async def get_projects(self) -> List[Project]:
        cursor = self.projects.find({})
        projects = await cursor.to_list(length=100)
        return [Project(**project) for project in projects]

    async def get_project(self, project_id: str) -> Optional[Project]:
        project = await self.projects.find_one({"id": project_id})
        return Project(**project) if project else None

    async def update_project(self, project_id: str, update_data: dict) -> Optional[Project]:
        update_data["updated_at"] = datetime.utcnow()
        result = await self.projects.find_one_and_update(
            {"id": project_id},
            {"$set": update_data},
            return_document=True
        )
        return Project(**result) if result else None

    async def delete_project(self, project_id: str) -> bool:
        result = await self.projects.delete_one({"id": project_id})
        return result.deleted_count > 0

    # Conversations
    async def get_conversation(self, project_id: str) -> Optional[Conversation]:
        conversation = await self.conversations.find_one({"project_id": project_id})
        return Conversation(**conversation) if conversation else None

    async def create_conversation(self, conversation: Conversation) -> Conversation:
        await self.conversations.insert_one(conversation.dict())
        return conversation

    async def add_message(self, project_id: str, message: Message) -> Optional[Conversation]:
        conversation = await self.get_conversation(project_id)
        
        if not conversation:
            # Create new conversation
            conversation = Conversation(
                project_id=project_id,
                messages=[message]
            )
            await self.create_conversation(conversation)
        else:
            # Update existing conversation
            result = await self.conversations.find_one_and_update(
                {"project_id": project_id},
                {
                    "$push": {"messages": message.dict()},
                    "$set": {"updated_at": datetime.utcnow()}
                },
                return_document=True
            )
            conversation = Conversation(**result) if result else None
        
        return conversation

    # Templates
    async def get_templates(self) -> List[Template]:
        cursor = self.templates.find({})
        templates = await cursor.to_list(length=100)
        return [Template(**template) for template in templates]

    async def get_template(self, template_id: str) -> Optional[Template]:
        template = await self.templates.find_one({"id": template_id})
        return Template(**template) if template else None


# Singleton instance
database = Database()