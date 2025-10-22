import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API_BASE = `${BACKEND_URL}/api`;

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Projects API
export const projectsAPI = {
  getAll: async () => {
    const response = await api.get('/projects');
    return response.data;
  },

  getById: async (projectId) => {
    const response = await api.get(`/projects/${projectId}`);
    return response.data;
  },

  create: async (projectData) => {
    const response = await api.post('/projects', projectData);
    return response.data;
  },

  update: async (projectId, updateData) => {
    const response = await api.put(`/projects/${projectId}`, updateData);
    return response.data;
  },

  delete: async (projectId) => {
    const response = await api.delete(`/projects/${projectId}`);
    return response.data;
  },
};

// Chat API
export const chatAPI = {
  sendMessage: async (projectId, message) => {
    const response = await api.post('/chat', {
      project_id: projectId,
      message: message,
    });
    return response.data;
  },

  getHistory: async (projectId) => {
    const response = await api.get(`/chat/history/${projectId}`);
    return response.data;
  },
};

// Code API
export const codeAPI = {
  get: async (projectId) => {
    const response = await api.get(`/code/${projectId}`);
    return response.data;
  },

  update: async (projectId, code) => {
    const response = await api.put(`/code/${projectId}`, { code });
    return response.data;
  },

  generate: async (prompt, context = null) => {
    const response = await api.post('/code/generate', { prompt, context });
    return response.data;
  },
};

// Templates API
export const templatesAPI = {
  getAll: async () => {
    const response = await api.get('/templates');
    return response.data;
  },

  getById: async (templateId) => {
    const response = await api.get(`/templates/${templateId}`);
    return response.data;
  },
};

// Health check
export const healthAPI = {
  check: async () => {
    const response = await api.get('/health');
    return response.data;
  },
};

export default api;