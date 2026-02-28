import React, { useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import { getBulletSuggestions } from '../../utils/bulletValidation';
import './FormSection.css';

function ExperienceForm() {
  const { experience, addExperience, removeExperience } = useResumeStore();
  const [showForm, setShowForm] = useState(false);
  const [newExp, setNewExp] = useState({
    company: '',
    position: '',
    startDate: '',
    endDate: '',
    description: ''
  });

  const handleAdd = () => {
    if (newExp.company && newExp.position) {
      addExperience(newExp);
      setNewExp({ company: '', position: '', startDate: '', endDate: '', description: '' });
      setShowForm(false);
    }
  };

  const getBulletGuidance = (description) => {
    if (!description || description.trim().length === 0) return [];
    return getBulletSuggestions(description);
  };

  return (
    <section className="form-section">
      <h2>Experience</h2>
      
      {experience.map((exp, index) => {
        const suggestions = getBulletGuidance(exp.description);
        return (
          <div key={index} className="entry-card">
            <div className="entry-header">
              <div>
                <div className="entry-title">{exp.position}</div>
                <div className="entry-subtitle">{exp.company}</div>
                <div className="entry-date">{exp.startDate} - {exp.endDate}</div>
                {exp.description && <div className="entry-description">{exp.description}</div>}
                {suggestions.length > 0 && (
                  <div className="bullet-suggestions">
                    {suggestions.map((suggestion, idx) => (
                      <div key={idx} className="bullet-hint">{suggestion}</div>
                    ))}
                  </div>
                )}
              </div>
              <button className="remove-btn" onClick={() => removeExperience(index)}>×</button>
            </div>
          </div>
        );
      })}

      {showForm ? (
        <div className="add-form">
          <div className="form-field">
            <label>Company</label>
            <input
              type="text"
              value={newExp.company}
              onChange={(e) => setNewExp({ ...newExp, company: e.target.value })}
              placeholder="Company Name"
            />
          </div>
          <div className="form-field">
            <label>Position</label>
            <input
              type="text"
              value={newExp.position}
              onChange={(e) => setNewExp({ ...newExp, position: e.target.value })}
              placeholder="Software Engineer"
            />
          </div>
          <div className="form-grid">
            <div className="form-field">
              <label>Start Date</label>
              <input
                type="text"
                value={newExp.startDate}
                onChange={(e) => setNewExp({ ...newExp, startDate: e.target.value })}
                placeholder="Jan 2020"
              />
            </div>
            <div className="form-field">
              <label>End Date</label>
              <input
                type="text"
                value={newExp.endDate}
                onChange={(e) => setNewExp({ ...newExp, endDate: e.target.value })}
                placeholder="Present"
              />
            </div>
          </div>
          <div className="form-field">
            <label>Description</label>
            <textarea
              value={newExp.description}
              onChange={(e) => setNewExp({ ...newExp, description: e.target.value })}
              placeholder="Key responsibilities and achievements..."
              rows={3}
            />
            {newExp.description && getBulletGuidance(newExp.description).length > 0 && (
              <div className="bullet-suggestions">
                {getBulletGuidance(newExp.description).map((suggestion, idx) => (
                  <div key={idx} className="bullet-hint">{suggestion}</div>
                ))}
              </div>
            )}
          </div>
          <div className="form-actions">
            <button className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
            <button className="btn-primary" onClick={handleAdd}>Add</button>
          </div>
        </div>
      ) : (
        <button className="add-btn" onClick={() => setShowForm(true)}>+ Add Experience</button>
      )}
    </section>
  );
}

export default ExperienceForm;
