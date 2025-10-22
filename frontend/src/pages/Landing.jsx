import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Sparkles, Code2, Zap, Layers, ArrowRight, CheckCircle2 } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Navigation */}
      <nav className="border-b border-slate-800/50 backdrop-blur-sm fixed w-full z-50 bg-slate-950/80">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-6 w-6 text-emerald-400" />
              <span className="text-xl font-bold text-white">BuildFlow</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">How it Works</a>
              <a href="#templates" className="text-gray-300 hover:text-white transition-colors">Templates</a>
            </div>
            <Link to="/dashboard">
              <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 mb-8">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <span className="text-emerald-400 text-sm font-medium">AI-Powered Development Platform</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Where Ideas
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"> Become Reality</span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Transform your concepts into production-ready applications using AI. 
              Chat, code, and deploy - all in one unified platform.
            </p>

            <div className="flex items-center justify-center space-x-4">
              <Link to="/dashboard">
                <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white text-lg px-8 py-6">
                  Start Building Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-slate-700 text-white hover:bg-slate-800 text-lg px-8 py-6">
                View Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-20 max-w-2xl mx-auto">
              <div>
                <div className="text-3xl font-bold text-white mb-2">1.5M+</div>
                <div className="text-gray-400">Active Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-2">2M+</div>
                <div className="text-gray-400">Apps Built</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-2">180+</div>
                <div className="text-gray-400">Countries</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Everything You Need</h2>
            <p className="text-xl text-gray-400">Powerful features to bring your ideas to life</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 hover:border-emerald-500/50 transition-all">
              <div className="bg-emerald-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Sparkles className="h-6 w-6 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">AI-Powered Chat</h3>
              <p className="text-gray-400">
                Describe what you want to build in natural language. Our AI understands and creates it for you.
              </p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 hover:border-emerald-500/50 transition-all">
              <div className="bg-cyan-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Code2 className="h-6 w-6 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Live Code Editor</h3>
              <p className="text-gray-400">
                See your code in real-time. Edit, refine, and customize with full control over your application.
              </p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 hover:border-emerald-500/50 transition-all">
              <div className="bg-purple-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Zap className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Instant Preview</h3>
              <p className="text-gray-400">
                Watch your application come to life instantly with hot-reload and live preview.
              </p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 hover:border-emerald-500/50 transition-all">
              <div className="bg-pink-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Layers className="h-6 w-6 text-pink-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Full-Stack Power</h3>
              <p className="text-gray-400">
                Frontend, backend, and database - all handled automatically. Focus on your vision.
              </p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 hover:border-emerald-500/50 transition-all">
              <div className="bg-orange-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <CheckCircle2 className="h-6 w-6 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Smart Templates</h3>
              <p className="text-gray-400">
                Start from pre-built templates or create from scratch. Customize everything to your needs.
              </p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 hover:border-emerald-500/50 transition-all">
              <div className="bg-blue-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Code2 className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Export & Deploy</h3>
              <p className="text-gray-400">
                Own your code completely. Export to GitHub or deploy instantly with one click.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-3xl p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Join thousands of developers and creators building the future with AI
            </p>
            <Link to="/dashboard">
              <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white text-lg px-8 py-6">
                Start Building Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 py-8 px-6">
        <div className="container mx-auto text-center text-gray-400">
          <p>&copy; 2025 BuildFlow. Built with AI.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;