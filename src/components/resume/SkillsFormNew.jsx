import React, { useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import './SkillsFormNew.css';

function SkillsFormNew() {
  const { skills, addSkill, removeSkill, suggestSkills } = useResumeStore();
  const [inputs, setInputs] = useState({ technical: '', soft: '', tools: '' });
  const [suggesting, setSuggesting] = useState(false);

  // Safety check for skills
  if (!skills || typeof skills !== 'object') {
    return null;
  }

  const categories = [
    { key: 'technical', label: 'Technical Skills' },
    { key: 'soft', label: 'Soft Skills' },
    { key: 'tools', label: 'Tools & Technologies' }
  ];

  const handleKeyDown = (category, e) => {
    if (e.key === 'Enter' && inputs[category].trim()) {
      e.preventDefault();
      addSkill(category, inputs[category].trim());
      setInputs({ ...inputs, [category]: '' });
    }
  };

  const handleSuggest = () => {
    setSuggesting(true);
    setTimeout(() => {
      suggestSkills();
      setSuggesting(false);
    }, 1000);
  };

  return (
    <section className="form-section skills-section">
      <div className="section-header">
        <h2>Skills</h2>
        <button 
          className="suggest-btn" 
          onClick={handleSuggest}
          disabled={suggesting}
        >
          {suggesting ? '⏳ Suggesting...' : '✨ Suggest Skills'}
        </button>
      </div>

      {categories.map(({ key, label }) => (
        <div key={key} className="skill-category">
          <label className="category-label">
            {label} ({skills[key]?.length || 0})
          </label>
          
          <div className="skill-pills">
            {(skills[key] || []).map((skill, index) => (
              <div key={index} className="skill-pill">
                <span>{skill}</span>
                <button
                  className="pill-remove"
                  onClick={() => removeSkill(key, index)}
                  aria-label="Remove skill"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <input
            type="text"
            className="skill-input"
            placeholder={`Type a skill and press Enter...`}
            value={inputs[key]}
            onChange={(e) => setInputs({ ...inputs, [key]: e.target.value })}
            onKeyDown={(e) => handleKeyDown(key, e)}
          />
        </div>
      ))}
    </section>
  );
}

export default SkillsFormNew;
