import React, { useState } from 'react';
import { useArtifactStore } from '../store/artifactStore';
import './BuildPanel.css';

function BuildPanel({ step }) {
  const [copied, setCopied] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const { addArtifact } = useArtifactStore();

  const promptText = `Build an AI Resume Builder feature for step ${step}. This is a placeholder prompt.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleBuildClick = () => {
    window.open('https://lovable.dev', '_blank');
    setShowUpload(true);
  };

  const handleUpload = (status) => {
    setUploadStatus(status);
    if (status === 'worked') {
      const artifact = {
        step,
        status: 'success',
        timestamp: new Date().toISOString()
      };
      addArtifact(step, artifact);
    }
  };

  return (
    <div className="build-panel-content">
      <div className="panel-section">
        <h3>Copy This Into Lovable</h3>
        <textarea 
          className="prompt-textarea"
          value={promptText}
          readOnly
        />
        <button className="copy-btn" onClick={handleCopy}>
          {copied ? '✓ Copied!' : 'Copy'}
        </button>
      </div>

      <div className="panel-section">
        <button className="build-btn" onClick={handleBuildClick}>
          Build in Lovable
        </button>
      </div>

      {showUpload && (
        <div className="panel-section upload-section">
          <h3>Upload Result</h3>
          <div className="upload-buttons">
            <button 
              className="upload-btn success"
              onClick={() => handleUpload('worked')}
            >
              It Worked
            </button>
            <button 
              className="upload-btn error"
              onClick={() => handleUpload('error')}
            >
              Error
            </button>
            <button 
              className="upload-btn screenshot"
              onClick={() => handleUpload('screenshot')}
            >
              Add Screenshot
            </button>
          </div>
          {uploadStatus && (
            <div className={`upload-status ${uploadStatus}`}>
              {uploadStatus === 'worked' && '✓ Artifact uploaded successfully!'}
              {uploadStatus === 'error' && '⚠ Error reported'}
              {uploadStatus === 'screenshot' && '📸 Screenshot added'}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default BuildPanel;
