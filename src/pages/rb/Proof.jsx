import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useArtifactStore } from '../../store/artifactStore';
import './Proof.css';

function Proof() {
  const navigate = useNavigate();
  const { hasArtifact } = useArtifactStore();
  
  // Load from localStorage
  const [submission, setSubmission] = useState(() => {
    const saved = localStorage.getItem('rb_final_submission');
    return saved ? JSON.parse(saved) : {
      lovableLink: '',
      githubLink: '',
      deployLink: '',
      checklist: {
        localStorage: false,
        livePreview: false,
        templateSwitch: false,
        colorPersist: false,
        atsScore: false,
        liveScoreUpdate: false,
        exportButtons: false,
        emptyStates: false,
        responsive: false,
        noErrors: false
      }
    };
  });
  
  const [copied, setCopied] = useState(false);

  // Save to localStorage whenever submission changes
  useEffect(() => {
    localStorage.setItem('rb_final_submission', JSON.stringify(submission));
  }, [submission]);

  const steps = [
    { num: 1, name: 'Problem', route: '/rb/01-problem' },
    { num: 2, name: 'Market', route: '/rb/02-market' },
    { num: 3, name: 'Architecture', route: '/rb/03-architecture' },
    { num: 4, name: 'HLD', route: '/rb/04-hld' },
    { num: 5, name: 'LLD', route: '/rb/05-lld' },
    { num: 6, name: 'Build', route: '/rb/06-build' },
    { num: 7, name: 'Test', route: '/rb/07-test' },
    { num: 8, name: 'Ship', route: '/rb/08-ship' }
  ];

  const checklistItems = [
    { id: 'localStorage', label: 'All form sections save to localStorage' },
    { id: 'livePreview', label: 'Live preview updates in real-time' },
    { id: 'templateSwitch', label: 'Template switching preserves data' },
    { id: 'colorPersist', label: 'Color theme persists after refresh' },
    { id: 'atsScore', label: 'ATS score calculates correctly' },
    { id: 'liveScoreUpdate', label: 'Score updates live on edit' },
    { id: 'exportButtons', label: 'Export buttons work (copy/download)' },
    { id: 'emptyStates', label: 'Empty states handled gracefully' },
    { id: 'responsive', label: 'Mobile responsive layout works' },
    { id: 'noErrors', label: 'No console errors on any page' }
  ];

  const allStepsComplete = steps.every(step => hasArtifact(step.num));
  const allChecklistComplete = Object.values(submission.checklist).every(v => v === true);
  const allLinksProvided = submission.lovableLink && submission.githubLink && submission.deployLink;
  
  // URL validation
  const isValidUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const linksValid = isValidUrl(submission.lovableLink) && 
                     isValidUrl(submission.githubLink) && 
                     isValidUrl(submission.deployLink);

  const isShipped = allStepsComplete && allChecklistComplete && allLinksProvided && linksValid;

  const handleChecklistToggle = (id) => {
    setSubmission(prev => ({
      ...prev,
      checklist: {
        ...prev.checklist,
        [id]: !prev.checklist[id]
      }
    }));
  };

  const handleCopySubmission = () => {
    const submissionText = `------------------------------------------
AI Resume Builder — Final Submission

Lovable Project: ${submission.lovableLink}
GitHub Repository: ${submission.githubLink}
Live Deployment: ${submission.deployLink}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------`;

    navigator.clipboard.writeText(submissionText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const completedSteps = steps.filter(step => hasArtifact(step.num)).length;
  const completedChecklist = Object.values(submission.checklist).filter(v => v).length;

  return (
    <div className="proof-page">
      <div className="proof-header">
        <div className="header-content">
          <h1>AI Resume Builder</h1>
          <p className="project-label">Project 3 — Build Track</p>
        </div>
        <div className={`status-badge ${isShipped ? 'shipped' : 'in-progress'}`}>
          {isShipped ? 'Shipped' : 'In Progress'}
        </div>
      </div>

      <div className="proof-content">
        {/* Step Completion Overview */}
        <section className="proof-section">
          <div className="section-header">
            <h2>Step Completion Overview</h2>
            <span className="progress-indicator">{completedSteps}/8 Complete</span>
          </div>
          <div className="steps-grid">
            {steps.map(step => (
              <div 
                key={step.num}
                className={`step-card ${hasArtifact(step.num) ? 'complete' : 'incomplete'}`}
                onClick={() => navigate(step.route)}
              >
                <div className="step-number">{step.num}</div>
                <div className="step-name">{step.name}</div>
                <div className="step-status">
                  {hasArtifact(step.num) ? '✓' : '○'}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Test Checklist */}
        <section className="proof-section">
          <div className="section-header">
            <h2>Test Checklist</h2>
            <span className="progress-indicator">{completedChecklist}/10 Passed</span>
          </div>
          <div className="checklist">
            {checklistItems.map(item => (
              <label key={item.id} className="checklist-item">
                <input
                  type="checkbox"
                  checked={submission.checklist[item.id]}
                  onChange={() => handleChecklistToggle(item.id)}
                />
                <span className="checkbox-custom"></span>
                <span className="checklist-label">{item.label}</span>
              </label>
            ))}
          </div>
        </section>

        {/* Artifact Collection */}
        <section className="proof-section">
          <div className="section-header">
            <h2>Artifact Collection</h2>
            <span className="required-badge">Required to mark Shipped</span>
          </div>
          <div className="artifact-form">
            <div className="form-group">
              <label>Lovable Project Link</label>
              <input
                type="url"
                placeholder="https://lovable.dev/projects/..."
                value={submission.lovableLink}
                onChange={(e) => setSubmission(prev => ({ ...prev, lovableLink: e.target.value }))}
                className={submission.lovableLink && !isValidUrl(submission.lovableLink) ? 'invalid' : ''}
              />
              {submission.lovableLink && !isValidUrl(submission.lovableLink) && (
                <span className="error-text">Invalid URL format</span>
              )}
            </div>
            <div className="form-group">
              <label>GitHub Repository Link</label>
              <input
                type="url"
                placeholder="https://github.com/username/repo"
                value={submission.githubLink}
                onChange={(e) => setSubmission(prev => ({ ...prev, githubLink: e.target.value }))}
                className={submission.githubLink && !isValidUrl(submission.githubLink) ? 'invalid' : ''}
              />
              {submission.githubLink && !isValidUrl(submission.githubLink) && (
                <span className="error-text">Invalid URL format</span>
              )}
            </div>
            <div className="form-group">
              <label>Deployed URL</label>
              <input
                type="url"
                placeholder="https://your-app.vercel.app"
                value={submission.deployLink}
                onChange={(e) => setSubmission(prev => ({ ...prev, deployLink: e.target.value }))}
                className={submission.deployLink && !isValidUrl(submission.deployLink) ? 'invalid' : ''}
              />
              {submission.deployLink && !isValidUrl(submission.deployLink) && (
                <span className="error-text">Invalid URL format</span>
              )}
            </div>
          </div>
        </section>

        {/* Final Submission */}
        <section className="proof-section">
          <div className="section-header">
            <h2>Final Submission</h2>
          </div>
          <button
            className="copy-submission-btn"
            onClick={handleCopySubmission}
            disabled={!isShipped}
          >
            {copied ? '✓ Copied!' : 'Copy Final Submission'}
          </button>
          
          {!isShipped && (
            <div className="requirements-list">
              <p className="requirements-title">Requirements to mark as Shipped:</p>
              <ul>
                {!allStepsComplete && <li>Complete all 8 steps ({completedSteps}/8)</li>}
                {!allChecklistComplete && <li>Pass all 10 checklist tests ({completedChecklist}/10)</li>}
                {!allLinksProvided && <li>Provide all 3 proof links</li>}
                {allLinksProvided && !linksValid && <li>Ensure all URLs are valid</li>}
              </ul>
            </div>
          )}
          
          {isShipped && (
            <div className="shipped-confirmation">
              <div className="confirmation-icon">✓</div>
              <p className="confirmation-text">Project 3 Shipped Successfully.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Proof;
