import React from 'react';
import './ContextHeader.css';

const stepTitles = {
  1: 'Problem Definition',
  2: 'Market Research',
  3: 'Architecture Design',
  4: 'High-Level Design',
  5: 'Low-Level Design',
  6: 'Build Implementation',
  7: 'Testing & QA',
  8: 'Ship & Deploy'
};

function ContextHeader({ step }) {
  return (
    <div className="context-header">
      <h1>{stepTitles[step]}</h1>
    </div>
  );
}

export default ContextHeader;
