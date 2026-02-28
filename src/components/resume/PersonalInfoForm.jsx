import React from 'react';
import { useResumeStore } from '../../store/resumeStore';
import './FormSection.css';

function PersonalInfoForm() {
  const { personalInfo, updatePersonalInfo } = useResumeStore();

  const handleChange = (field, value) => {
    updatePersonalInfo({ ...personalInfo, [field]: value });
  };

  return (
    <section className="form-section">
      <h2>Personal Information</h2>
      <div className="form-grid">
        <div className="form-field">
          <label>Full Name</label>
          <input
            type="text"
            value={personalInfo.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="John Doe"
          />
        </div>
        <div className="form-field">
          <label>Email</label>
          <input
            type="email"
            value={personalInfo.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="john@example.com"
          />
        </div>
        <div className="form-field">
          <label>Phone</label>
          <input
            type="tel"
            value={personalInfo.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="(555) 123-4567"
          />
        </div>
        <div className="form-field">
          <label>Location</label>
          <input
            type="text"
            value={personalInfo.location}
            onChange={(e) => handleChange('location', e.target.value)}
            placeholder="San Francisco, CA"
          />
        </div>
      </div>
    </section>
  );
}

export default PersonalInfoForm;
