import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Plus, Sparkles, Clock, Search, Grid, List, Loader2 } from 'lucide-react';
import { projectsAPI, templatesAPI } from '../services/api';
import { useToast } from '../hooks/use-toast';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewProject, setShowNewProject] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadProjects();
    loadTemplates();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await projectsAPI.getAll();
      setProjects(data);
    } catch (error) {
      console.error('Error loading projects:', error);
      toast({
        title: 'Error',
        description: 'Failed to load projects',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const loadTemplates = async () => {
    try {
      const data = await templatesAPI.getAll();
      setTemplates(data);
    } catch (error) {
      console.error('Error loading templates:', error);
    }
  };

  const handleCreateProject = async () => {
    if (!projectName.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter a project name',
        variant: 'destructive',
      });
      return;
    }

    try {
      setCreating(true);
      const newProject = await projectsAPI.create({
        name: projectName,
        description: projectDescription,
      });
      
      setProjects([newProject, ...projects]);
      setShowNewProject(false);
      setProjectName('');
      setProjectDescription('');
      
      toast({
        title: 'Success',
        description: 'Project created successfully',
      });
      
      // Navigate to editor
      window.location.href = `/editor/${newProject.id}`;
    } catch (error) {
      console.error('Error creating project:', error);
      toast({
        title: 'Error',
        description: 'Failed to create project',
        variant: 'destructive',
      });
    } finally {
      setCreating(false);
    }
  };

  const handleCreateFromTemplate = async (templateId) => {
    try {
      setCreating(true);
      const newProject = await projectsAPI.create({
        name: `New Project from Template`,
        description: 'Created from template',
        template_id: templateId,
      });
      
      toast({
        title: 'Success',
        description: 'Project created from template',
      });
      
      window.location.href = `/editor/${newProject.id}`;
    } catch (error) {
      console.error('Error creating project:', error);
      toast({
        title: 'Error',
        description: 'Failed to create project',
        variant: 'destructive',
      });
    } finally {
      setCreating(false);
    }
  };

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800/50 backdrop-blur-sm bg-slate-950/80">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <Sparkles className="h-6 w-6 text-emerald-400" />
              <span className="text-xl font-bold text-white">BuildFlow</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Button variant="outline" className="border-slate-700 text-white hover:bg-slate-800">
                Templates
              </Button>
              <Dialog open={showNewProject} onOpenChange={setShowNewProject}>
                <DialogTrigger asChild>
                  <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
                    <Plus className="mr-2 h-4 w-4" />
                    New Project
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-900 border-slate-700">
                  <DialogHeader>
                    <DialogTitle className="text-white">Create New Project</DialogTitle>
                    <DialogDescription className="text-gray-400">
                      Start from scratch or choose a template
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div>
                      <label className="text-sm text-gray-400 mb-2 block">Project Name</label>
                      <Input
                        placeholder="My Awesome App"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                        className="bg-slate-800 border-slate-700 text-white"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-2 block">Description (optional)</label>
                      <Input
                        placeholder="Describe your project..."
                        value={projectDescription}
                        onChange={(e) => setProjectDescription(e.target.value)}
                        className="bg-slate-800 border-slate-700 text-white"
                      />
                    </div>
                    {templates.length > 0 && (
                      <div className="pt-4">
                        <p className="text-sm text-gray-400 mb-3">Or start with a template:</p>
                        <div className="grid grid-cols-2 gap-3">
                          {templates.map(template => (
                            <button
                              key={template.id}
                              onClick={() => handleCreateFromTemplate(template.id)}
                              disabled={creating}
                              className="group"
                            >
                              <div className="border border-slate-700 rounded-lg overflow-hidden hover:border-emerald-500 transition-all">
                                <img
                                  src={template.thumbnail}
                                  alt={template.name}
                                  className="w-full h-24 object-cover"
                                />
                                <div className="p-3 bg-slate-800">
                                  <p className="text-sm font-medium text-white">{template.name}</p>
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    <Button 
                      onClick={handleCreateProject}
                      disabled={creating}
                      className="w-full bg-emerald-500 hover:bg-emerald-600 text-white"
                    >
                      {creating ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Creating...
                        </>
                      ) : (
                        'Create Blank Project'
                      )}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Search and View Toggle */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">My Projects</h1>
            <p className="text-gray-400">Manage and organize your applications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-800 border-slate-700 text-white w-64"
              />
            </div>
            <div className="flex border border-slate-700 rounded-lg">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setViewMode('grid')}
                className={viewMode === 'grid' ? 'bg-slate-800 text-white' : 'text-gray-400'}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setViewMode('list')}
                className={viewMode === 'list' ? 'bg-slate-800 text-white' : 'text-gray-400'}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-emerald-400" />
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            {filteredProjects.map(project => (
              <Link key={project.id} to={`/editor/${project.id}`}>
                <Card className="bg-slate-800/50 border-slate-700/50 hover:border-emerald-500/50 transition-all group">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={project.thumbnail}
                      alt={project.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-white">{project.name}</CardTitle>
                    <CardDescription className="text-gray-400">
                      {project.description || 'No description'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm text-gray-400">
                      <Clock className="h-4 w-4 mr-2" />
                      Updated {formatDate(project.updated_at)}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}

        {!loading && filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-4">
              {searchTerm ? 'No projects found' : 'No projects yet'}
            </p>
            {!searchTerm && (
              <Button 
                onClick={() => setShowNewProject(true)}
                className="bg-emerald-500 hover:bg-emerald-600 text-white"
              >
                <Plus className="mr-2 h-4 w-4" />
                Create Your First Project
              </Button>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;