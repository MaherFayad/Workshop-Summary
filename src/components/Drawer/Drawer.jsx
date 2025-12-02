import React from 'react';
import './Drawer.css';
import { SearchIcon, NewChatIcon, PinIcon } from '../icons/Icons';

// Drawer Destination Item
export const DrawerDestination = ({
  label,
  icon,
  selected = false,
  badge,
  onClick,
  rtl = false,
  bold = false
}) => {
  return (
    <div 
      className={`drawer-destination ${selected ? 'selected' : ''} ${rtl ? 'rtl' : ''}`}
      onClick={onClick}
    >
      {selected && <div className="drawer-destination-bg" />}
      {icon && <div className="drawer-destination-icon">{icon}</div>}
      <span className={`drawer-destination-label ${selected ? 'selected' : ''} ${bold ? 'bold' : ''}`}>
        {label}
      </span>
      {badge && <span className="drawer-destination-badge">{badge}</span>}
    </div>
  );
};

// Drawer Section Header
export const DrawerSectionHeader = ({ title, rtl = false }) => {
  return (
    <div className={`drawer-section-header ${rtl ? 'rtl' : ''}`}>
      <span>{title}</span>
    </div>
  );
};

// Search Input for Drawer
export const DrawerSearch = ({ placeholder = "Type message...", onSearch, rtl = false }) => {
  return (
    <div className={`drawer-search ${rtl ? 'rtl' : ''}`}>
      <button className="drawer-search-btn">
        <SearchIcon size={24} color="#141B34" />
      </button>
      <input 
        type="text" 
        className="drawer-search-input"
        placeholder={placeholder}
        onChange={(e) => onSearch?.(e.target.value)}
        dir={rtl ? "rtl" : "ltr"}
      />
    </div>
  );
};

// Main Drawer Component
const Drawer = ({
  isOpen = false,
  sections = [],
  onClose,
  onNewChat,
  rtl = false
}) => {
  return (
    <div className={`drawer-overlay ${isOpen ? 'open' : ''} ${rtl ? 'rtl' : ''}`} onClick={onClose}>
      <div 
        className={`drawer ${rtl ? 'rtl' : ''}`} 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-container">
          <DrawerSearch rtl={rtl} />
          
          <DrawerDestination
            label={rtl ? "محادثة جديدة" : "New Chat"}
            selected={false}
            onClick={onNewChat}
            icon={<NewChatIcon size={20} color="#161616" />}
            rtl={rtl}
            bold={true}
          />
          
          {sections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="drawer-section">
              {section.title && <DrawerSectionHeader title={section.title} rtl={rtl} />}
              {section.items.map((item, itemIndex) => (
                <DrawerDestination
                  key={itemIndex}
                  label={item.label}
                  icon={item.icon}
                  selected={item.selected}
                  badge={item.badge}
                  onClick={item.onClick}
                  rtl={rtl}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Drawer;

