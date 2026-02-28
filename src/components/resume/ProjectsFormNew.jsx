import React, { useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import { getBulletSuggestions } from '../../utils/bulletValidation';
import './ProjectsFormNew.css';
import './FormSection.css';

function ProjectsFormNew() {
  const { projects, addProject, updateProject, removeProject } = useResumeStore();
  const [showForm, setShowForm] = useState(false);
  const [expandedProjects, setExpandedProjects] = useState(new Set());
  const [newProj, setNewProj] = useState({
    name: '',
    description: '',
    techStack: [],
    liveUrl: '',
    githubUrl: ''
  });
  const [techInput, setTechInput] = useState('');

  const MAX_DESC_LENGTH = 200;

  const handleAdd = () => {
    if (newProj.name && newProj.description) {
      addProject(newProj);
      setNewProj({ name: '', description: '', techStack: [], liveUrl: '', githubUrl: '' });
      setShowForm(false);
    }
  };

  const toggleProject = (id) => {
    const newExpanded = new Set(expandedProjects);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedProjects(newExpanded);
  };

  const handleTechKeyDown = (e) => {
    if (e.key === 'Enter' && techInput.trim()) {
      e.preventDefault();
      setNewProj({
        ...newProj,
        techStack: [...newProj.techStack, techInput.trim()]
      });
      setTechInput('');
    }
  };

  const removeTech = (index) => {
    setNewProj({
      ...newProj,
      techStack: newProj.techStack.filter((_, i) => i !== index)
    });
  };

  const getBulletGuidance = (description) => {
    if (!description || description.trim().length === 0) return [];
    return getBulletSuggestions(description);
  };

  const charCount = newProj.description.length;
  const isOverLimit = charCount > MAX_DESC_LENGTH;

  return (
    <section className="form-section projects-accordion">
      <h2>Projects</h2>
      
      {projects.map((proj) => {
        const isExpanded = expandedProjects.has(proj.id);
        const suggestions = getBulletGuidance(proj.description);
        
        return (
          <div key={proj.id} className="project-entry">
            <div className="project-header" onClick={() => toggleProject(proj.id)}>
              <div className="project-title-display">{proj.name}</div>
              <div className="project-actions">
                <button
                  className="remove-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeProject(proj.id);
                  }}
                >
                  ×
                </button>
                <button className={`toggle-btn ${isExpanded ? 'expanded' : ''}`}>
                  ▼
                </button>
              </div>
            </div>
            
            {isExpanded && (
              <div className="project-content expanded">
                <div className="entry-description">{proj.description}</div>
                {proj.techStack && proj.techStack.length > 0 && (
                  <div className="tech-pills" style={{ marginTop: '0.75rem' }}>
                    {proj.techStack.map((tech, idx) => (
                      <div key={idx} className="tech-pill">{tech}</div>
                    ))}
                  </div>
                )}
                {(proj.liveUrl || proj.githubUrl) && (
                  <div style={{ marginTop: '0.75rem', fontSize: '0.875rem', color: '#666666' }}>
                    {proj.liveUrl && <div>Live: {proj.liveUrl}</div>}
                    {proj.githubUrl && <div>GitHub: {proj.githubUrl}</div>}
                  </div>
                )}
                {suggestions.length > 0 && (
                  <div className="bullet-suggestions">
                    {suggestions.map((suggestion, idx) => (
                      <div key={idx} className="bullet-hint">{suggestion}</div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

      {showForm ? (
        <div className="add-form">
          <div className="form-field">
            <label>Project Title</label>
            <input
              type="text"
              value={newProj.name}
              onChange={(e) => setNewProj({ ...newProj, name: e.target.value })}
              placeholder="My Awesome Project"
            />
          </div>
          
          <div className="form-field">
            <label>Description</label>
            <textarea
              value={newProj.description}
              onChange={(e) => setNewProj({ ...newProj, description: e.target.value })}
              placeholder="Brief description of the project..."
              rows={3}
              maxLength={MAX_DESC_LENGTH}
            />
            <div className={`char-counter ${isOverLimit ? 'warning' : ''}`}>
              {charCount}/{MAX_DESC_LENGTH}
            </div>
            {newProj.description && getBulletGuidance(newProj.description).length > 0 && (
              <div className="bullet-suggestions">
                {getBulletGuidance(newProj.description).map((suggestion, idx) => (
                  <div key={idx} className="bullet-hint">{suggestion}</div>
                ))}
              </div>
            )}
          </div>

          <div className="tech-stack-input">
            <label className="tech-stack-label">Tech Stack</label>
            <div className="tech-pills">
              {newProj.techStack.map((tech, index) => (
                <div key={index} className="tech-pill">
                  <span>{tech}</span>
                  <button
                    className="pill-remove"
                    onClick={() => removeTech(index)}
                    aria-label="Remove tech"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <input
              type="text"
              className="skill-input"
              placeholder="Type a technology and press Enter..."
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              onKeyDown={handleTechKeyDown}
            />
          </div>

          <div className="url-inputs">
            <div className="form-field">
              <label>Live URL (optional)</label>
              <input
                type="url"
                value={newProj.liveUrl}
                onChange={(e) => setNewProj({ ...newProj, liveUrl: e.target.value })}
                placeholder="https://demo.example.com"
              />
            </div>
            <div className="form-field">
              <label>GitHub URL (optional)</label>
              <input
                type="url"
                value={newProj.githubUrl}
                onChange={(e) => setNewProj({ ...newProj, githubUrl: e.target.value })}
                placeholder="https://github.com/username/project"
              />
            </div>
          </div>

          <div className="form-actions">
            <button className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
            <button className="btn-primary" onClick={handleAdd} disabled={!newProj.name || !newProj.description}>
              Add
            </button>
          </div>
        </div>
      ) : (
        <button className="add-btn" onClick={() => setShowForm(true)}>+ Add Project</button>
      )}
    </section>
  );
}

export default ProjectsFormNew;
