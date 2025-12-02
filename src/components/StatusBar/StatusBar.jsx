import React from 'react';
import './StatusBar.css';

const StatusBar = ({ rtl = false }) => {
  return (
    <div className={`status-bar ${rtl ? 'rtl' : ''}`}>
      <div className="status-bar-left">
        <span className="status-time">9:41</span>
      </div>
      <div className="status-bar-right">
        <div className="status-signal">
          <div className="signal-bar" style={{ height: '4px' }}></div>
          <div className="signal-bar" style={{ height: '6px' }}></div>
          <div className="signal-bar" style={{ height: '8px' }}></div>
          <div className="signal-bar" style={{ height: '10px' }}></div>
        </div>
        <span className="status-wifi">
          <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
            <path d="M7.5 10.5C8.05228 10.5 8.5 10.0523 8.5 9.5C8.5 8.94772 8.05228 8.5 7.5 8.5C6.94772 8.5 6.5 8.94772 6.5 9.5C6.5 10.0523 6.94772 10.5 7.5 10.5Z" fill="currentColor"/>
            <path d="M4.5 7C5.3 6.2 6.4 5.7 7.5 5.7C8.6 5.7 9.7 6.2 10.5 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M2 4.5C3.5 3 5.4 2 7.5 2C9.6 2 11.5 3 13 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </span>
        <div className="status-battery">
          <div className="battery-body">
            <div className="battery-level" style={{ width: '80%' }}></div>
          </div>
          <div className="battery-cap"></div>
        </div>
      </div>
    </div>
  );
};

export default StatusBar;

