import React from 'react';
import './Topbar.css';
import StatusBar from '../StatusBar/StatusBar';
import { ArrowIcon, MenuIcon } from '../icons/Icons';

const Topbar = ({ rtl = false, onMenuClick, onBackClick }) => {
  return (
    <div className={`topbar ${rtl ? 'rtl' : ''}`}>
      <StatusBar rtl={rtl} />
      <div className="topbar-actions">
        <button className="topbar-btn" onClick={onBackClick}>
          <ArrowIcon direction={rtl ? "right" : "left"} size={24} color="#141B34" />
        </button>
        <button className="topbar-btn" onClick={onMenuClick}>
          <MenuIcon size={24} color="#141B34" />
        </button>
      </div>
    </div>
  );
};

export default Topbar;

