# BuildFlow - AI-Powered Development Platform

A hybrid clone of Emergent.sh and Lovable.dev, featuring AI-powered code generation, real-time chat assistance, and a complete project management system.

## 🚀 Features

### Core Functionality
- **AI Chat Assistant**: Natural language interface powered by Ollama + LangChain
- **Live Code Editor**: Real-time code editing with syntax highlighting
- **Instant Preview**: See your application come to life immediately
- **Project Management**: Create, organize, and manage multiple projects
- **Template Library**: Start quickly with pre-built templates
- **Full-Stack Architecture**: React frontend + FastAPI backend + MongoDB

### Key Highlights
- 🤖 **Local AI**: Runs entirely on Ollama (no external API keys needed)
- 💬 **Conversational Development**: Build apps by chatting with AI
- 📝 **Code Generation**: AI generates clean React code with Tailwind CSS
- 🎨 **Modern UI**: Dark theme with emerald accents
- 📦 **Template System**: SaaS Landing, Dashboard, and more
- 🔄 **Real-time Updates**: Hot reload for instant feedback

## 📋 Prerequisites

- Docker environment (already configured)
- Node.js & Yarn (for frontend)
- Python 3.11+ (for backend)
- MongoDB (configured)
- **Ollama** (for AI features - see setup guide)

## 🛠️ Tech Stack

### Frontend
- React 19, Tailwind CSS, shadcn/ui, Axios, React Router

### Backend
- FastAPI, MongoDB + Motor, Ollama, LangChain, Pydantic

## 🚦 Quick Start

### 1. Access the Application
- **Frontend**: https://creation-engine.preview.emergentagent.com
- **Backend API**: https://creation-engine.preview.emergentagent.com/api/health

### 2. Set Up Ollama (Required for AI)

```bash
# Install Ollama
curl -fsSL https://ollama.com/install.sh | sh

# Start service
ollama serve &

# Download model
ollama pull llama3.2
```

**See [OLLAMA_SETUP.md](./OLLAMA_SETUP.md) for detailed instructions**

### 3. Create Your First Project

1. Go to Dashboard
2. Click "New Project"
3. Enter project name
4. Start chatting with AI!

## 📁 Structure

```
/app
├── frontend/          # React app
│   ├── src/pages/    # Landing, Dashboard, Editor
│   └── src/services/ # API layer
├── backend/          # FastAPI
│   ├── server.py    # Main API
│   ├── models.py    # Data models
│   ├── database.py  # MongoDB
│   └── ai_service.py # Ollama integration
```

## 🔌 API Endpoints

- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `POST /api/chat` - Chat with AI
- `GET /api/templates` - Get templates
- `GET /api/health` - Health check

## 🎨 Example Prompts

```
"Create a landing page with hero section and features"
"Build a dashboard with statistics cards"
"Add a contact form with validation"
```

## 🔧 Development

```bash
# Restart services
sudo supervisorctl restart all

# View logs
tail -f /var/log/supervisor/backend.err.log
tail -f /var/log/supervisor/frontend.out.log
```

## ⚠️ Important

**Ollama must be running for AI features**. Without it:
- Project management works
- Code editing works  
- AI chat shows setup instructions

## 📊 Status

### ✅ Complete
- Full-stack application
- Project CRUD operations
- AI chat with Ollama
- Template system
- Real-time preview
- MongoDB integration

### 📝 Note
All data is now served from backend APIs (no mock data).

## 🐛 Troubleshooting

**AI not responding?**
```bash
# Check Ollama
ollama list
ps aux | grep ollama

# Check backend
curl http://localhost:8001/api/health
```

**Frontend issues?**
```bash
sudo supervisorctl status frontend
tail -f /var/log/supervisor/frontend.err.log
```

## 📚 Documentation

- [Ollama Setup Guide](./OLLAMA_SETUP.md)
- [API Contracts](./contracts.md)

## 🙏 Credits

Inspired by Emergent.sh and Lovable.dev
Built with shadcn/ui and Ollama

---

**Made with Emergent** 🚀
