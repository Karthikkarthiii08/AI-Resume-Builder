import React, { useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import { generatePlainText, copyToClipboard, validateResumeForExport, triggerPrint } from '../../utils/exportUtils';
import './ExportActions.css';

function ExportActions() {
  const store = useResumeStore();
  const [copied, setCopied] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [warnings, setWarnings] = useState([]);

  const handlePrint = () => {
    const validation = validateResumeForExport(store);
    
    if (!validation.isValid) {
      setWarnings(validation.warnings);
      setShowWarning(true);
      // Still allow print after showing warning
      setTimeout(() => {
        triggerPrint();
      }, 100);
    } else {
      triggerPrint();
    }
  };

  const handleCopyText = async () => {
    const validation = validateResumeForExport(store);
    
    if (!validation.isValid) {
      setWarnings(validation.warnings);
      setShowWarning(true);
    }
    
    const plainText = generatePlainText(store);
    
    try {
      await copyToClipboard(plainText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDismissWarning = () => {
    setShowWarning(false);
  };

  return (
    <div className="export-actions">
      <button className="export-btn copy-btn" onClick={handleCopyText}>
        {copied ? '✓ Copied!' : '📋 Copy as Text'}
      </button>
      
      {showWarning && (
        <div className="export-warning">
          <div className="warning-content">
            <div className="warning-title">Your resume may look incomplete.</div>
            <ul className="warning-list">
              {warnings.map((warning, index) => (
                <li key={index}>{warning}</li>
              ))}
            </ul>
            <button className="warning-dismiss" onClick={handleDismissWarning}>
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ExportActions;
