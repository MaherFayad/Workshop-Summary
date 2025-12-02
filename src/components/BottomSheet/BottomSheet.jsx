import React from 'react';
import './BottomSheet.css';
import { HomeIcon } from '../icons/Icons';

// Bottom Sheet Item
export const BottomSheetItem = ({ icon, label, onClick, rtl = false }) => {
  return (
    <div className={`bottom-sheet-item ${rtl ? 'rtl' : ''}`} onClick={onClick}>
      <div className="bottom-sheet-item-icon">
        {icon || <HomeIcon size={20} color="#141B34" />}
      </div>
      <span className="bottom-sheet-item-label">{label}</span>
    </div>
  );
};

// Section Header
export const BottomSheetSectionHeader = ({ title, rtl = false }) => {
  return (
    <div className={`bottom-sheet-section-header ${rtl ? 'rtl' : ''}`}>
      <span>{title}</span>
    </div>
  );
};

// Main Bottom Sheet Component
const BottomSheet = ({
  isOpen = false,
  title,
  items = [],
  onClose,
  rtl = false
}) => {
  return (
    <div 
      className={`bottom-sheet-overlay ${isOpen ? 'open' : ''}`}
      onClick={onClose}
    >
      <div 
        className={`bottom-sheet ${rtl ? 'rtl' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bottom-sheet-handle">
          <div className="handle-bar" />
        </div>
        
        {title && <BottomSheetSectionHeader title={title} rtl={rtl} />}
        
        <div className="bottom-sheet-content">
          {items.map((item, index) => (
            <BottomSheetItem
              key={index}
              icon={item.icon}
              label={item.label}
              onClick={item.onClick}
              rtl={rtl}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BottomSheet;

