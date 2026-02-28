import React, { useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import './FormSection.css';

function EducationForm() {
  const { education, addEducation, removeEducation } = useResumeStore();
  const [showForm, setShowForm] = useState(false);
  const [newEdu, setNewEdu] = useState({
    school: '',
    degree: '',
    startDate: '',
    endDate: ''
  });

  const handleAdd = () => {
    if (newEdu.school && newEdu.degree) {
      addEducation(newEdu);
      setNewEdu({ school: '', degree: '', startDate: '', endDate: '' });
      setShowForm(false);
    }
  };

  return (
    <section className="form-section">
      <h2>Education</h2>
      
      {education.map((edu, index) => (
        <div key={index} className="entry-card">
          <div className="entry-header">
            <div>
              <div className="entry-title">{edu.degree}</div>
              <div className="entry-subtitle">{edu.school}</div>
              <div className="entry-date">{edu.startDate} - {edu.endDate}</div>
            </div>
            <button className="remove-btn" onClick={() => removeEducation(index)}>×</button>
          </div>
        </div>
      ))}

      {showForm ? (
        <div className="add-form">
          <div className="form-field">
            <label>School</label>
            <input
              type="text"
              value={newEdu.school}
              onChange={(e) => setNewEdu({ ...newEdu, school: e.target.value })}
              placeholder="University Name"
            />
          </div>
          <div className="form-field">
            <label>Degree</label>
            <input
              type="text"
              value={newEdu.degree}
              onChange={(e) => setNewEdu({ ...newEdu, degree: e.target.value })}
              placeholder="Bachelor of Science in Computer Science"
            />
          </div>
          <div className="form-grid">
            <div className="form-field">
              <label>Start Date</label>
              <input
                type="text"
                value={newEdu.startDate}
                onChange={(e) => setNewEdu({ ...newEdu, startDate: e.target.value })}
                placeholder="2019"
              />
            </div>
            <div className="form-field">
              <label>End Date</label>
              <input
                type="text"
                value={newEdu.endDate}
                onChange={(e) => setNewEdu({ ...newEdu, endDate: e.target.value })}
                placeholder="2023"
              />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
            <button className="btn-primary" onClick={handleAdd}>Add</button>
          </div>
        </div>
      ) : (
        <button className="add-btn" onClick={() => setShowForm(true)}>+ Add Education</button>
      )}
    </section>
  );
}

export default EducationForm;
