import React, { useState } from 'react';
import './ThinkingProcess.css';
import { ArrowIcon } from '../icons/Icons';

const ThinkingProcess = ({ 
  rtl = false,
  isOpen = false,
  onToggle,
  steps = []
}) => {
  return (
    <div className={`thinking-process ${rtl ? 'rtl' : ''} ${isOpen ? 'open' : ''}`}>
      <div className="thinking-header" onClick={onToggle}>
        <span className="thinking-title">Show Thinking</span>
        <ArrowIcon 
          direction={isOpen ? "up" : "down"} 
          size={16.67} 
          color="#6c737f" 
        />
      </div>
      
      {isOpen && (
        <div className="thinking-content">
          {steps.map((step, index) => (
            <div key={index} className="thinking-step">
              <h4 className="step-title">{step.title}</h4>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Standalone Thinking Process with toggle state
export const ThinkingProcessCard = ({ rtl = false, steps = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <ThinkingProcess 
      rtl={rtl}
      isOpen={isOpen}
      onToggle={() => setIsOpen(!isOpen)}
      steps={steps}
    />
  );
};

export default ThinkingProcess;

