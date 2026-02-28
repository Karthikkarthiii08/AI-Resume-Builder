import React from 'react';
import { useResumeStore } from '../../store/resumeStore';
import './FormSection.css';

function LinksForm() {
  const { links, updateLinks } = useResumeStore();

  const handleChange = (field, value) => {
    updateLinks({ ...links, [field]: value });
  };

  return (
    <section className="form-section">
      <h2>Links</h2>
      <div className="form-grid">
        <div className="form-field">
          <label>GitHub</label>
          <input
            type="url"
            value={links.github}
            onChange={(e) => handleChange('github', e.target.value)}
            placeholder="https://github.com/username"
          />
        </div>
        <div className="form-field">
          <label>LinkedIn</label>
          <input
            type="url"
            value={links.linkedin}
            onChange={(e) => handleChange('linkedin', e.target.value)}
            placeholder="https://linkedin.com/in/username"
          />
        </div>
      </div>
    </section>
  );
}

export default LinksForm;
