import React from 'react';
import './ProofFooter.css';

function ProofFooter({ step, canProceed, onNext }) {
  return (
    <div className="proof-footer">
      <div className="footer-content">
        <div className="step-indicator">
          Step {step} of 8
        </div>
        <button 
          className="next-btn"
          onClick={onNext}
          disabled={!canProceed}
        >
          {step === 8 ? 'Go to Proof' : 'Next Step'}
        </button>
      </div>
    </div>
  );
}

export default ProofFooter;
