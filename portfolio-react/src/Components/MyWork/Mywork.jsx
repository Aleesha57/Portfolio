// src/Components/MyWork/Mywork.jsx
import React, { useEffect, useState } from 'react';
import './mywork.css';
import theme_pattern from '../../assets/theme_pattern.svg';
import arrow_icon from '../../assets/arrow_icon.svg';
import api from '../../api/api';

export const Mywork = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch projects on component mount
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const data = await api.getProjects();
        console.log('✓ Projects loaded:', data);
        setProjects(data);
        setError(null);
      } catch (err) {
        console.error('✗ Error loading projects:', err);
        setError('Failed to load projects. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedProject(null);
    setIsModalOpen(false);
  };

  // Handle loading state
  if (loading) {
    return (
      <div className="mywork">
        <div className="mywork-title">
          <h1>My latest work</h1>
          <img src={theme_pattern} alt="Theme pattern decoration" />
        </div>
        <div className="loading">Loading projects...</div>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="mywork">
        <div className="mywork-title">
          <h1>My latest work</h1>
          <img src={theme_pattern} alt="Theme pattern decoration" />
        </div>
        <div className="error-message">
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div id="work" className="mywork">
      <div className="mywork-title">
        <h1>My latest work</h1>
        <img src={theme_pattern} alt="Theme pattern decoration" />
      </div>

      <div className="mywork-container">
        {projects.length === 0 ? (
          <p className="no-projects">No projects available yet.</p>
        ) : (
          projects.map((work) => (
            <div 
              key={work.id} 
              className="project-card" 
              onClick={() => openModal(work)}
            >
              <img 
                src={work.image} 
                alt={work.title}
                onError={(e) => {
                  console.error('Image failed to load:', work.image);
                  e.target.src = theme_pattern;
                  e.target.style.objectFit = 'contain';
                }}
              />
              <div className="project-info">
                <h3>{work.title}</h3>
                <p>{work.tools_used}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mywork-showmore">
        <p>Show More</p>
        <img src={arrow_icon} alt="Show more arrow" />
      </div>

      {/* Modal */}
      {isModalOpen && selectedProject && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            
            <img
              className="modal-image"
              src={selectedProject.image}
              alt={selectedProject.title}
              onError={(e) => {
                e.target.src = theme_pattern;
                e.target.style.objectFit = 'contain';
              }}
            />
            
            <h2 className="modal-title">{selectedProject.title}</h2>
            <p className="modal-description">{selectedProject.description}</p>
            
            <div className="modal-tools">
              <strong>Tools Used:</strong> {selectedProject.tools_used}
            </div>
            
            {selectedProject.github_link && (
              <a
                className="modal-github"
                href={selectedProject.github_link}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub →
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
};