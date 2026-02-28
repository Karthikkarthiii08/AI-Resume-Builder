import React, { useEffect, useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import './ImprovementPanel.css';

function ImprovementPanel() {
  const store = useResumeStore();
  const [improvements, setImprovements] = useState([]);

  useEffect(() => {
    const result = store.getTopImprovements();
    setImprovements(result);
  }, [
    store.personalInfo,
    store.summary,
    store.education,
    store.experience,
    store.projects,
    store.skills,
    store.links
  ]);

  if (improvements.length === 0) {
    return null;
  }

  return (
    <div className="improvement-panel">
      <h4>Top 3 Improvements</h4>
      <div className="improvements-list">
        {improvements.map((improvement, index) => (
          <div key={index} className="improvement-item">
            <div className="improvement-number">{index + 1}</div>
            <div className="improvement-content">
              <div className="improvement-text">{improvement.text}</div>
              <div className="improvement-action">{improvement.action}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ImprovementPanel;
