// src/api/api.js
const API_BASE_URL = 'http://localhost:8000';

export const api = {
  // Get all projects
  getProjects: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/projects/`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching projects:', error);
      throw error;
    }
  },

  // Get single project
  getProject: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/projects/${id}/`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching project:', error);
      throw error;
    }
  },

  // Helper to get full image URL
  getImageUrl: (imagePath) => {
    if (!imagePath) return '';
    if (imagePath.startsWith('http')) {
      return imagePath;
    }
    return `${API_BASE_URL}${imagePath}`;
  }
};

export default api;