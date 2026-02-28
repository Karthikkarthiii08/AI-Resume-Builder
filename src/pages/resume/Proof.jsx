import React from 'react';
import ResumeNav from '../../components/resume/ResumeNav';
import './Proof.css';

function Proof() {
  return (
    <div className="proof-page-resume">
      <ResumeNav />
      
      <div className="proof-content-resume">
        <div className="proof-container-resume">
          <h1>Proof of Work</h1>
          <p className="proof-subtitle">Artifacts and deliverables will be displayed here.</p>
          
          <div className="proof-placeholder">
            <div className="placeholder-icon">📋</div>
            <p>No artifacts uploaded yet</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Proof;
