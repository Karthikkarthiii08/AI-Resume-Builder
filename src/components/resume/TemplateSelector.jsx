import React from 'react';
import { useResumeStore } from '../../store/resumeStore';
import './TemplateSelector.css';

function TemplateSelector() {
  const { selectedTemplate, setTemplate } = useResumeStore();

  const templates = [
    { id: 'classic', name: 'Classic' },
    { id: 'modern', name: 'Modern' },
    { id: 'minimal', name: 'Minimal' }
  ];

  return (
    <div className="template-selector">
      <label className="template-label">Template</label>
      <div className="template-tabs">
        {templates.map(template => (
          <button
            key={template.id}
            className={`template-tab ${selectedTemplate === template.id ? 'active' : ''}`}
            onClick={() => setTemplate(template.id)}
          >
            {template.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TemplateSelector;
