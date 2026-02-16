import React from 'react';
import './ProgressIndicator.css';

function ProgressIndicator({ currentStep }) {
  const steps = [
    { number: 1, label: 'Select Doctor' },
    { number: 2, label: 'Select Date' },
    { number: 3, label: 'Select Time' },
    { number: 4, label: 'Confirm' },
  ];

  return (
    <div className="progress-indicator">
      {steps.map((step, index) => (
        <React.Fragment key={step.number}>
          <div className="step-item">
            <div className={`step-circle ${currentStep >= step.number ? 'active' : ''}`}>
              {step.number}
            </div>
            <div className={`step-label ${currentStep >= step.number ? 'active' : ''}`}>
              {step.label}
            </div>
          </div>
          {index < steps.length - 1 && (
            <div className={`step-line ${currentStep > step.number ? 'active' : ''}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

export default ProgressIndicator;