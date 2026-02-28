import React, { useEffect, useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import './ATSScore.css';

function ATSScore() {
  const store = useResumeStore();
  const [atsData, setAtsData] = useState({ score: 0, suggestions: [] });

  useEffect(() => {
    const result = store.calculateATSScore();
    setAtsData(result);
  }, [
    store.personalInfo,
    store.summary,
    store.education,
    store.experience,
    store.projects,
    store.skills,
    store.links
  ]);

  return (
    <div className="ats-score-container">
      <div className="ats-header">
        <h3>ATS Readiness Score</h3>
      </div>
      
      <div className="score-display">
        <div className="score-number">{atsData.score}</div>
        <div className="score-label">/ 100</div>
      </div>
      
      <div className="score-meter">
        <div 
          className="score-fill" 
          style={{ width: `${atsData.score}%` }}
        />
      </div>
      
      {atsData.suggestions.length > 0 && (
        <div className="suggestions">
          <h4>Suggestions</h4>
          <ul>
            {atsData.suggestions.map((suggestion, index) => (
              <li key={index}>
                {typeof suggestion === 'string' ? suggestion : suggestion.text}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ATSScore;
