import React from 'react';
import './Timeline.css';

// Timeline Node Component (horizontal)
export const TimelineNode = ({ 
  tense = 'past', // 'past' | 'current' | 'future'
  state = 'completed', // 'start' | 'open' | 'in_progress' | 'completed' | 'end'
  isLast = false,
  rtl = false 
}) => {
  const nodeSize = tense === 'current' ? 16 : 12;
  const filled = tense === 'past' || tense === 'current';
  
  return (
    <div className={`timeline-node ${rtl ? 'rtl' : ''}`}>
      <div 
        className={`node-circle ${tense} ${state} ${filled ? 'filled' : ''}`}
        style={{ width: nodeSize, height: nodeSize }}
      />
      {!isLast && <div className={`node-line ${tense}`} />}
    </div>
  );
};

// Timeline Preview Item (horizontal layout)
export const TimelinePreviewItem = ({
  date,
  title,
  tense = 'past',
  state = 'completed',
  isLast = false,
  rtl = false
}) => {
  return (
    <div className={`timeline-preview-item ${rtl ? 'rtl' : ''}`}>
      <p className="timeline-date">{date}</p>
      <div className="timeline-node-wrapper">
        <TimelineNode tense={tense} state={state} isLast={isLast} rtl={rtl} />
      </div>
      <div className="timeline-text">
        <p className="timeline-title">{title}</p>
      </div>
    </div>
  );
};

// Timeline Card Component (horizontal)
export const TimelineCard = ({
  title,
  subtitle,
  items = [],
  rtl = false,
  onClick
}) => {
  return (
    <div className={`timeline-card ${rtl ? 'rtl' : ''}`} onClick={onClick}>
      <div className="timeline-card-gradient" />
      <div className="timeline-card-info">
        <h3 className="timeline-card-title">{title}</h3>
        <p className="timeline-card-subtitle">{subtitle}</p>
      </div>
      <div className="timeline-card-status">
        {items.slice(0, 3).map((item, index) => (
          <TimelinePreviewItem
            key={index}
            date={item.date}
            title={item.title}
            tense={item.tense}
            state={item.state}
            isLast={index === items.slice(0, 3).length - 1}
            rtl={rtl}
          />
        ))}
      </div>
    </div>
  );
};

// Full Timeline Component (horizontal)
const Timeline = ({ items = [], rtl = false }) => {
  return (
    <div className={`timeline ${rtl ? 'rtl' : ''}`}>
      {items.map((item, index) => (
        <div key={index} className="timeline-item">
          <span className="timeline-item-date">{item.date}</span>
          <div className="timeline-node-row">
            <TimelineNode 
              tense={item.tense}
              state={item.state}
              isLast={index === items.length - 1}
              rtl={rtl}
            />
          </div>
          <h4 className="timeline-item-title">{item.title}</h4>
          {item.description && (
            <p className="timeline-item-description">{item.description}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default Timeline;
