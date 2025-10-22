// Mock data for the AI builder platform

export const mockProjects = [
  {
    id: '1',
    name: 'E-Commerce Store',
    description: 'Build a modern e-commerce platform with cart and checkout',
    thumbnail: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=400&h=300&fit=crop',
    created_at: '2025-01-15T10:30:00Z',
    updated_at: '2025-01-20T14:22:00Z',
    status: 'active'
  },
  {
    id: '2',
    name: 'Task Manager',
    description: 'Simple task management app with drag and drop',
    thumbnail: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=300&fit=crop',
    created_at: '2025-01-10T09:15:00Z',
    updated_at: '2025-01-18T16:45:00Z',
    status: 'active'
  },
  {
    id: '3',
    name: 'Portfolio Website',
    description: 'Personal portfolio with blog and contact form',
    thumbnail: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop',
    created_at: '2025-01-05T14:20:00Z',
    updated_at: '2025-01-15T11:30:00Z',
    status: 'active'
  }
];

export const mockConversations = [
  {
    id: '1',
    role: 'user',
    content: 'Create a modern landing page for a SaaS product',
    timestamp: '2025-01-20T10:00:00Z'
  },
  {
    id: '2',
    role: 'assistant',
    content: 'I\'ll create a modern landing page for you with a hero section, features, pricing, and CTA. Let me start building...',
    timestamp: '2025-01-20T10:00:05Z'
  }
];

export const mockCode = `import React from 'react';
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
            Transform your ideas into reality with our platform
          </p>
          <Button size="lg">Start Building</Button>
        </div>
      </main>
    </div>
  );
}

export default App;`;

export const mockAIResponses = [
  "I'll help you build that. Let me start by creating the basic structure...",
  "I've added the component. Would you like me to style it differently?",
  "Great! I've updated the code. The changes are now visible in the preview.",
  "I can add that feature. Let me implement it for you...",
  "Done! I've added the requested functionality. Check the preview on the right."
];

export const mockTemplates = [
  {
    id: 't1',
    name: 'SaaS Landing',
    description: 'Modern landing page for SaaS products',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop'
  },
  {
    id: 't2',
    name: 'Dashboard',
    description: 'Admin dashboard with charts and tables',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop'
  },
  {
    id: 't3',
    name: 'Blog',
    description: 'Clean blog template with markdown support',
    thumbnail: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&h=300&fit=crop'
  },
  {
    id: 't4',
    name: 'E-Commerce',
    description: 'Full-featured online store',
    thumbnail: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400&h=300&fit=crop'
  }
];