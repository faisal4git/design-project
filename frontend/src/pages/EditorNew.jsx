import React, { useState, useRef, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Sparkles, Send, Code2, Eye, MessageSquare, Settings, ArrowLeft, Play, Loader2 } from 'lucide-react';
import { projectsAPI, chatAPI } from '../services/api';
import { useToast } from '../hooks/use-toast';

const EditorNew = () => {
  const { projectId } = useParams();
  const [project, setProject] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [activeTab, setActiveTab] = useState('preview');
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const { toast } = useToast();

  useEffect(() => {
    loadProject();
    loadChatHistory();
  }, [projectId]);

  const loadProject = async () => {
    if (!projectId || projectId === 'new') {
      setProject({ id: 'new', name: 'New Project', description: '' });
      return;
    }

    try {
      setIsLoading(true);
      const data = await projectsAPI.getById(projectId);
      setProject(data);
      setCode(data.code || '');
    } catch (error) {
      console.error('Error loading project:', error);
      toast({
        title: 'Error',
        description: 'Failed to load project',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const loadChatHistory = async () => {
    if (!projectId || projectId === 'new') {
      setMessages([{
        role: 'assistant',
        content: "Hi! I'm your AI assistant. Tell me what you'd like to build, and I'll help you create it."
      }]);
      return;
    }

    try {
      const data = await chatAPI.getHistory(projectId);
      setMessages(data.messages || []);
    } catch (error) {
      console.error('Error loading chat history:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isSending) return;
    if (!projectId || projectId === 'new') {
      toast({
        title: 'Info',
        description: 'Please create a project first',
      });
      return;
    }

    const userMessage = {
      role: 'user',
      content: inputMessage
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsSending(true);

    try {
      const response = await chatAPI.sendMessage(projectId, inputMessage);
      
      const aiMessage = {
        role: 'assistant',
        content: response.response
      };
      
      setMessages(prev => [...prev, aiMessage]);

      // Update code if provided
      if (response.updated_code) {
        setCode(response.updated_code);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Add fallback message
      const fallbackMessage = {
        role: 'assistant',
        content: "I'm having trouble connecting to the AI service. Please make sure Ollama is running with 'ollama serve' and you have a model installed."
      };
      setMessages(prev => [...prev, fallbackMessage]);
      
      toast({
        title: 'AI Service Error',
        description: 'Make sure Ollama is running',
        variant: 'destructive',
      });
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-950">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-400" />
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800/50 bg-slate-900/80 backdrop-blur-sm">
        <div className="px-6 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/dashboard">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="flex items-center space-x-2">
              <Sparkles className="h-5 w-5 text-emerald-400" />
              <span className="text-white font-medium">{project?.name || 'Loading...'}</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" className="border-slate-700 text-white hover:bg-slate-800">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600 text-white">
              <Play className="h-4 w-4 mr-2" />
              Deploy
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Chat */}
        <div className="w-96 border-r border-slate-800/50 flex flex-col bg-slate-900/50">
          <div className="p-4 border-b border-slate-800/50">
            <div className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5 text-emerald-400" />
              <h2 className="text-white font-semibold">AI Assistant</h2>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.role === 'user'
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-800 text-gray-200'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
            {isSending && (
              <div className="flex justify-start">
                <div className="bg-slate-800 text-gray-200 rounded-lg p-3">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-slate-800/50">
            <div className="relative">
              <Textarea
                ref={textareaRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Describe what you want to build..."
                className="bg-slate-800 border-slate-700 text-white resize-none pr-12"
                rows={3}
                disabled={isSending}
              />
              <Button
                size="sm"
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isSending}
                className="absolute bottom-2 right-2 bg-emerald-500 hover:bg-emerald-600 text-white"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Right Content - Editor/Preview */}
        <div className="flex-1 flex flex-col">
          {/* Tabs */}
          <div className="flex items-center space-x-1 p-2 bg-slate-900/50 border-b border-slate-800/50">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setActiveTab('preview')}
              className={activeTab === 'preview' ? 'bg-slate-800 text-white' : 'text-gray-400 hover:text-white'}
            >
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setActiveTab('code')}
              className={activeTab === 'code' ? 'bg-slate-800 text-white' : 'text-gray-400 hover:text-white'}
            >
              <Code2 className="h-4 w-4 mr-2" />
              Code
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto">
            {activeTab === 'preview' ? (
              <div className="h-full bg-white">
                {code ? (
                  <iframe
                    srcDoc={`
                      <!DOCTYPE html>
                      <html>
                        <head>
                          <script src="https://cdn.tailwindcss.com"></script>
                        </head>
                        <body>
                          <div id="root"></div>
                          <script type="module">
                            ${code}
                          </script>
                        </body>
                      </html>
                    `}
                    className="w-full h-full border-0"
                    title="Preview"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400">
                    <div className="text-center">
                      <Code2 className="h-16 w-16 mx-auto mb-4 opacity-50" />
                      <p>No code to preview yet</p>
                      <p className="text-sm mt-2">Start chatting with the AI to generate code</p>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full bg-slate-900 p-4">
                {code ? (
                  <pre className="text-gray-300 text-sm font-mono overflow-auto">
                    <code>{code}</code>
                  </pre>
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400">
                    <div className="text-center">
                      <MessageSquare className="h-16 w-16 mx-auto mb-4 opacity-50" />
                      <p>No code generated yet</p>
                      <p className="text-sm mt-2">Chat with the AI to start building</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditorNew;
