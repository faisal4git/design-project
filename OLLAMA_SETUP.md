# Ollama Setup Guide for BuildFlow

## Overview
BuildFlow uses Ollama + LangChain for AI-powered code generation and chat functionality. This guide will help you set up Ollama to enable the AI features.

## Prerequisites
- Docker environment (already configured)
- Internet connection for downloading models

## Installation Steps

### 1. Install Ollama
Run the following command in the terminal:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

### 2. Start Ollama Service
```bash
ollama serve
```

**Note:** This command needs to run in the background. You can run it in a separate terminal or use:
```bash
nohup ollama serve > /var/log/ollama.log 2>&1 &
```

### 3. Download a Model
For code generation, we recommend using `llama3.2` or `codellama`:

```bash
# Recommended: Llama 3.2 (general purpose, good for chat)
ollama pull llama3.2

# Alternative: CodeLlama (specialized for code)
ollama pull codellama

# Lightweight option: Llama 3.2 1B (faster, less resource intensive)
ollama pull llama3.2:1b
```

### 4. Test Ollama
Verify that Ollama is working:

```bash
ollama list
```

You should see the downloaded model(s) in the list.

### 5. Update Backend Configuration (Optional)
By default, the backend connects to Ollama at `http://localhost:11434`. If you need to change this:

Edit `/app/backend/ai_service.py` and update the `ollama_host` variable:
```python
self.ollama_host = os.getenv("OLLAMA_HOST", "http://your-custom-host:11434")
```

Or set the environment variable in `/app/backend/.env`:
```
OLLAMA_HOST=http://localhost:11434
```

## Using BuildFlow AI Features

Once Ollama is set up:

1. **Create a Project**: Go to Dashboard → New Project
2. **Chat with AI**: In the editor, use the chat sidebar to describe what you want to build
3. **Generate Code**: The AI will generate React code based on your prompts
4. **Iterate**: Continue chatting to refine and improve your application

## Example Prompts

- "Create a landing page with a hero section and features"
- "Add a contact form with validation"
- "Build a dashboard with cards showing statistics"
- "Create a product card grid with images"
- "Add a navbar with dropdown menu"

## Troubleshooting

### AI not responding
- Check if Ollama is running: `ps aux | grep ollama`
- Verify model is downloaded: `ollama list`
- Check backend logs: `tail -f /var/log/supervisor/backend.err.log`
- Test Ollama directly: `ollama run llama3.2 "Hello"`

### Slow responses
- Consider using a lighter model like `llama3.2:1b`
- Ensure sufficient system resources (RAM, CPU)
- Check Ollama logs: `tail -f /var/log/ollama.log`

### Connection errors
- Verify Ollama is accessible: `curl http://localhost:11434/api/tags`
- Check firewall settings if using remote Ollama
- Ensure OLLAMA_HOST is set correctly

## Model Recommendations

| Model | Size | Best For | Speed |
|-------|------|----------|-------|
| llama3.2:1b | ~1.3GB | Quick responses, simple tasks | Fast |
| llama3.2 | ~2GB | Balanced performance | Medium |
| codellama | ~3.8GB | Code-specific tasks | Slower |
| llama3:8b | ~4.7GB | Best quality responses | Slowest |

## Without Ollama

If Ollama is not installed, the AI features will show fallback messages guiding users to set it up. The rest of the application (project management, code editing, preview) will work normally.

## Resources

- [Ollama Official Website](https://ollama.com)
- [Ollama GitHub](https://github.com/ollama/ollama)
- [Available Models](https://ollama.com/library)
- [LangChain Documentation](https://python.langchain.com/)

## Support

If you encounter issues:
1. Check the backend health endpoint: `curl http://localhost:8001/api/health`
2. Review logs in `/var/log/supervisor/backend.err.log`
3. Test Ollama independently: `ollama run llama3.2 "test"`
