import React from 'react';
import { useResumeStore } from '../../store/resumeStore';
import './FormSection.css';

function SummaryForm() {
  const { summary, updateSummary } = useResumeStore();

  return (
    <section className="form-section">
      <h2>Professional Summary</h2>
      <div className="form-field">
        <textarea
          value={summary}
          onChange={(e) => updateSummary(e.target.value)}
          placeholder="Brief overview of your professional background and key strengths..."
          rows={4}
        />
      </div>
    </section>
  );
}

export default SummaryForm;
