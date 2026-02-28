import React from 'react';
import { useNavigate } from 'react-router-dom';
import TopBar from './TopBar';
import ContextHeader from './ContextHeader';
import BuildPanel from './BuildPanel';
import ProofFooter from './ProofFooter';
import { useArtifactStore } from '../store/artifactStore';
import './PremiumLayout.css';

function PremiumLayout({ step, children }) {
  const navigate = useNavigate();
  const { hasArtifact } = useArtifactStore();
  
  const canProceed = hasArtifact(step);
  
  const handleNext = () => {
    if (!canProceed) return;
    
    const routes = [
      '/rb/01-problem',
      '/rb/02-market',
      '/rb/03-architecture',
      '/rb/04-hld',
      '/rb/05-lld',
      '/rb/06-build',
      '/rb/07-test',
      '/rb/08-ship'
    ];
    
    if (step < 8) {
      navigate(routes[step]);
    } else {
      navigate('/rb/proof');
    }
  };

  return (
    <div className="premium-layout">
      <TopBar step={step} />
      <ContextHeader step={step} />
      
      <div className="content-container">
        <main className="main-workspace">
          {children}
        </main>
        
        <aside className="build-panel">
          <BuildPanel step={step} />
        </aside>
      </div>
      
      <ProofFooter 
        step={step} 
        canProceed={canProceed}
        onNext={handleNext}
      />
    </div>
  );
}

export default PremiumLayout;
