import React from 'react';
import './Options.css';

// Single Option Card
export const OptionCard = ({ 
  title, 
  description, 
  selected = false, 
  recommended = false,
  rtl = false,
  onClick 
}) => {
  return (
    <div 
      className={`option-card ${selected ? 'selected' : ''} ${recommended ? 'has-badge' : ''} ${rtl ? 'rtl' : ''}`}
      onClick={onClick}
    >
      <div className="option-content">
        <div className="option-text">
          <p className="option-title">{title}</p>
          <p className="option-description">{description}</p>
        </div>
        <div className="option-radio">
          <div className={`radio-outer ${selected ? 'selected' : ''}`}>
            {selected && <div className="radio-inner" />}
          </div>
        </div>
      </div>
      {recommended && (
        <div className="recommended-badge">
          <span>Recommended</span>
        </div>
      )}
    </div>
  );
};

// Options List Container
const Options = ({ 
  options = [], 
  selectedId = null, 
  rtl = false,
  onSelect 
}) => {
  return (
    <div className={`options-container ${rtl ? 'rtl' : ''}`}>
      {options.map((option) => (
        <OptionCard
          key={option.id}
          title={option.title}
          description={option.description}
          selected={selectedId === option.id}
          recommended={option.recommended}
          rtl={rtl}
          onClick={() => onSelect?.(option.id)}
        />
      ))}
    </div>
  );
};

// Recommended Badge Component
export const RecommendedBadge = ({ text = "Recommended" }) => {
  return (
    <div className="recommended-tag">
      <span>{text}</span>
    </div>
  );
};

export default Options;

