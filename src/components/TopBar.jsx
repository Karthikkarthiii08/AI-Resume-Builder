import React from 'react';
import { useArtifactStore } from '../store/artifactStore';
import './TopBar.css';

function TopBar({ step }) {
  const { hasArtifact } = useArtifactStore();
  const isComplete = hasArtifact(step);
  
  return (
    <div className="top-bar">
      <div className="top-bar-left">
        AI Resume Builder
      </div>
      <div className="top-bar-center">
        Project 3 — Step {step} of 8
      </div>
      <div className="top-bar-right">
        <span className={`status-badge ${isComplete ? 'complete' : 'pending'}`}>
          {isComplete ? '✓ Complete' : 'In Progress'}
        </span>
      </div>
    </div>
  );
}

export default TopBar;
