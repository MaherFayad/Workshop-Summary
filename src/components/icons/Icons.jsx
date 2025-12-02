import React from 'react';

// Star Icon for AI/Bot
export const StarsIcon = ({ size = 10.667, color = "#1b8354" }) => (
  <svg width={size} height={size} viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.33 0L6.5 3.83L10.33 5L6.5 6.17L5.33 10L4.17 6.17L0.33 5L4.17 3.83L5.33 0Z" fill={color}/>
  </svg>
);

// Arrow Right/Down Icon
export const ArrowIcon = ({ direction = "right", size = 16, color = "#6c737f" }) => {
  const rotation = direction === "down" ? 90 : direction === "up" ? -90 : direction === "left" ? 180 : 0;
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: `rotate(${rotation}deg)` }}>
      <path d="M6 12L10 8L6 4" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
};

// Copy Icon
export const CopyIcon = ({ size = 24, color = "#141B34" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="9" y="9" width="10" height="10" rx="2" stroke={color} strokeWidth="1.5"/>
    <path d="M5 15V5C5 3.89543 5.89543 3 7 3H15" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

// Refresh/Regenerate Icon
export const RefreshIcon = ({ size = 24, color = "#141B34" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C15.3019 3 18.1885 4.77814 19.7545 7.42909M21 4V8H17" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Thumb Up Icon
export const ThumbUpIcon = ({ size = 24, color = "#141B34", filled = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : "none"} xmlns="http://www.w3.org/2000/svg">
    <path d="M7 22V11M2 13V20C2 21.1046 2.89543 22 4 22H17.4262C18.907 22 20.1662 20.9197 20.3914 19.4562L21.4683 12.4562C21.7479 10.6389 20.3418 9 18.5032 9H15V5C15 3.34315 13.6569 2 12 2C11.4477 2 11 2.44772 11 3V3.5C11 4.88071 10.3808 6.17834 9.31282 7.03647L7.68718 8.36353C7.24663 8.71802 7 9.25683 7 9.82V11" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Thumb Down Icon
export const ThumbDownIcon = ({ size = 24, color = "#141B34", filled = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : "none"} xmlns="http://www.w3.org/2000/svg">
    <path d="M17 2V13M22 11V4C22 2.89543 21.1046 2 20 2H6.57381C5.09301 2 3.83379 3.08033 3.60864 4.54382L2.53172 11.5438C2.25209 13.3611 3.6582 15 5.49692 15H9V19C9 20.6569 10.3431 22 12 22C12.5523 22 13 21.5523 13 21V20.5C13 19.1193 13.6192 17.8217 14.6872 16.9635L16.3128 15.6365C16.7534 15.282 17 14.7432 17 14.18V13" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Microphone Icon
export const MicrophoneIcon = ({ size = 24, color = "#141B34" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="9" y="2" width="6" height="11" rx="3" stroke={color} strokeWidth="1.5"/>
    <path d="M5 10V11C5 14.866 8.13401 18 12 18C15.866 18 19 14.866 19 11V10" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 18V22M12 22H8M12 22H16" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

// Attachment Icon
export const AttachmentIcon = ({ size = 24, color = "#141B34" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21.4425 11.0568L12.2426 20.2568C10.0711 22.4284 6.57139 22.4284 4.39981 20.2568C2.22823 18.0852 2.22823 14.5855 4.39981 12.4139L13.5997 3.21401C15.0091 1.80464 17.2993 1.80464 18.7086 3.21401C20.118 4.62339 20.118 6.91361 18.7086 8.32299L9.86571 17.166C9.16102 17.8707 8.01591 17.8707 7.31122 17.166C6.60654 16.4614 6.60654 15.3163 7.31122 14.6116L15.4425 6.4803" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Send Icon
export const SendIcon = ({ size = 24, color = "#ffffff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 2L11 13" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Menu/Hamburger Icon
export const MenuIcon = ({ size = 24, color = "#141B34" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 6H20M4 12H20M4 18H20" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

// Close Icon
export const CloseIcon = ({ size = 24, color = "#141B34" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 6L6 18M6 6L18 18" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

// Home Icon
export const HomeIcon = ({ size = 20, color = "#141B34" }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2.5 7.5L10 1.66667L17.5 7.5V16.6667C17.5 17.1269 17.3244 17.5684 17.0118 17.8935C16.6993 18.2187 16.2754 18.4 15.8333 18.4H4.16667C3.72464 18.4 3.30072 18.2187 2.98816 17.8935C2.67559 17.5684 2.5 17.1269 2.5 16.6667V7.5Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Pin Icon
export const PinIcon = ({ size = 20, color = "#141B34" }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 10.8333C11.3807 10.8333 12.5 9.71404 12.5 8.33333C12.5 6.95262 11.3807 5.83333 10 5.83333C8.61929 5.83333 7.5 6.95262 7.5 8.33333C7.5 9.71404 8.61929 10.8333 10 10.8333Z" stroke={color} strokeWidth="1.5"/>
    <path d="M10 17.5C13.3333 14.1667 16.6667 11.2217 16.6667 8.33333C16.6667 5.44496 13.6819 3.33333 10 3.33333C6.31811 3.33333 3.33333 5.44496 3.33333 8.33333C3.33333 11.2217 6.66667 14.1667 10 17.5Z" stroke={color} strokeWidth="1.5"/>
  </svg>
);

// Search Icon
export const SearchIcon = ({ size = 24, color = "#141B34" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="11" cy="11" r="7" stroke={color} strokeWidth="1.5"/>
    <path d="M20 20L17 17" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

// Plus Icon
export const PlusIcon = ({ size = 16, color = "#141B34" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 3V13M3 8H13" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

// New Chat Icon (edit/compose)
export const NewChatIcon = ({ size = 20, color = "#161616" }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 1.875C10.3452 1.875 10.625 2.15482 10.625 2.5C10.625 2.84518 10.3452 3.125 10 3.125C8.2147 3.125 6.93857 3.12647 5.96875 3.25684C5.01688 3.38481 4.45373 3.62634 4.04004 4.04004C3.62634 4.45373 3.38481 5.01688 3.25684 5.96875C3.12647 6.93857 3.125 8.2147 3.125 10C3.125 11.7853 3.12647 13.0614 3.25684 14.0312C3.38481 14.9831 3.62634 15.5463 4.04004 15.96C4.45373 16.3737 5.01688 16.6152 5.96875 16.7432C6.93857 16.8735 8.2147 16.875 10 16.875C11.7853 16.875 13.0614 16.8735 14.0312 16.7432C14.9831 16.6152 15.5463 16.3737 15.96 15.96C16.3737 15.5463 16.6152 14.9831 16.7432 14.0312C16.8735 13.0614 16.875 11.7853 16.875 10C16.875 9.65482 17.1548 9.375 17.5 9.375C17.8452 9.375 18.125 9.65482 18.125 10V10.0479C18.125 11.7752 18.1253 13.1355 17.9824 14.1982C17.8358 15.2887 17.5284 16.1591 16.8438 16.8438C16.1591 17.5284 15.2887 17.8358 14.1982 17.9824C13.1355 18.1253 11.7752 18.125 10.0479 18.125H9.95215C8.22481 18.125 6.86447 18.1253 5.80176 17.9824C4.71135 17.8358 3.84087 17.5284 3.15625 16.8438C2.47163 16.1591 2.1642 15.2887 2.01758 14.1982C1.8747 13.1355 1.87499 11.7752 1.875 10.0479V9.95215C1.87499 8.22481 1.8747 6.86447 2.01758 5.80176C2.1642 4.71135 2.47163 3.84087 3.15625 3.15625C3.84087 2.47163 4.71135 2.1642 5.80176 2.01758C6.86447 1.8747 8.22481 1.87499 9.95215 1.875H10ZM14.2383 2.54199C15.1275 1.6529 16.5688 1.65282 17.458 2.54199C18.3472 3.43117 18.3471 4.87249 17.458 5.76172L11.9287 11.292C11.9062 11.3145 11.8834 11.3363 11.8613 11.3584C11.0543 12.1656 10.5613 12.6597 9.9541 12.999C9.61545 13.1882 9.10178 13.3537 8.57617 13.5C8.03534 13.6505 7.41238 13.798 6.81836 13.9395L6.81152 13.9414C6.60039 13.9917 6.37808 13.9289 6.22461 13.7754C6.07115 13.6219 6.00832 13.3996 6.05859 13.1885L6.06055 13.1816C6.20198 12.5876 6.35048 11.9646 6.50098 11.4238C6.64723 10.8983 6.81178 10.3845 7.00098 10.0459C7.34029 9.43868 7.83442 8.94565 8.6416 8.13867C8.66366 8.11662 8.68548 8.09381 8.70801 8.07129L14.2383 2.54199ZM9.5918 8.95508C8.69671 9.85016 8.33732 10.2186 8.09277 10.6562C7.98548 10.8484 7.85339 11.2268 7.70508 11.7598C7.64171 11.9875 7.57791 12.2317 7.51465 12.4854C7.76827 12.4221 8.01249 12.3583 8.24023 12.2949C8.77319 12.1466 9.15162 12.0145 9.34375 11.9072C9.78139 11.6627 10.1498 11.3033 11.0449 10.4082L14.9639 6.48828L13.5117 5.03613L9.5918 8.95508ZM16.5742 3.42578C16.1732 3.02477 15.5231 3.02485 15.1221 3.42578L14.3955 4.15234L15.8477 5.60449L16.5742 4.87793C16.9752 4.47685 16.9752 3.8268 16.5742 3.42578Z" fill={color}/>
  </svg>
);

// Star Rating Icon
export const StarIcon = ({ size = 24, color = "#6c737f", filled = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : "none"} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Eye/View Icon
export const ViewIcon = ({ size = 24, color = "#ffffff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.5"/>
  </svg>
);

// Chat Icon
export const ChatIcon = ({ size = 24, color = "#141B34" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 11.5C21.0034 12.8199 20.6951 14.1219 20.1 15.3C19.3944 16.7118 18.3098 17.8992 16.9674 18.7293C15.6251 19.5594 14.0782 19.9994 12.5 20C11.1801 20.0035 9.87812 19.6951 8.7 19.1L3 21L4.9 15.3C4.30493 14.1219 3.99656 12.8199 4 11.5C4.00061 9.92179 4.44061 8.37488 5.27072 7.03258C6.10083 5.69028 7.28825 4.6056 8.7 3.90003C9.87812 3.30496 11.1801 2.99659 12.5 3.00003H13C15.0843 3.11502 17.053 3.99479 18.5291 5.47089C20.0052 6.94699 20.885 8.91568 21 11V11.5Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Stop Icon
export const StopIcon = ({ size = 24, color = "#ffffff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="12" height="12" rx="2" stroke={color} strokeWidth="1.5"/>
  </svg>
);

// Voice Wave Icon (sound wave bars) - with audio-reactive support
// audioLevels: array of 5 values (0-1) for each bar's height, or null for static SVG
export const VoiceWaveIcon = ({ size = 24, color = "#141B34", animated = false, audioLevels = null, className = "" }) => {
  // Check if we have valid audio levels
  const hasAudioLevels = Array.isArray(audioLevels) && audioLevels.length === 5;
  
  // Static SVG version (no audio levels)
  if (!hasAudioLevels) {
    return (
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className={`voice-wave-icon ${animated ? 'voice-wave-animated' : ''} ${className}`}
      >
        <path className="voice-bar bar-1" d="M4 10V14" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path className="voice-bar bar-2" d="M8 8V16" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path className="voice-bar bar-3" d="M12 6V18" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path className="voice-bar bar-4" d="M16 8V16" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path className="voice-bar bar-5" d="M20 10V14" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    );
  }

  // Audio-reactive version using HTML divs with inline styles
  const barWidth = 2;
  const gap = 3;
  const maxH = [4, 8, 12, 8, 4]; // max heights in pixels
  const barStyle = {
    width: barWidth,
    backgroundColor: color,
    borderRadius: 1,
    transition: 'height 0.08s ease-out',
  };

  return (
    <div 
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: `${gap}px`,
        width: `${size}px`,
        height: `${size}px`,
      }}
    >
      <div style={{ ...barStyle, height: Math.round(maxH[0] * audioLevels[0]) *2 }} />
      <div style={{ ...barStyle, height: Math.round(maxH[1] * audioLevels[1]) *2 }} />
      <div style={{ ...barStyle, height: Math.round(maxH[2] * audioLevels[2]) *2 }} />
      <div style={{ ...barStyle, height: Math.round(maxH[3] * audioLevels[3]) *2 }} />
      <div style={{ ...barStyle, height: Math.round(maxH[4] * audioLevels[4]) *2 }} />
    </div>
  );
};

// Arrow Up Right Icon (diagonal arrow)
export const ArrowUpRightIcon = ({ size = 24, color = "#1b8354" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 17L17 7M17 7H9M17 7V15" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default {
  StarsIcon,
  ArrowIcon,
  CopyIcon,
  RefreshIcon,
  ThumbUpIcon,
  ThumbDownIcon,
  MicrophoneIcon,
  AttachmentIcon,
  SendIcon,
  MenuIcon,
  CloseIcon,
  HomeIcon,
  PinIcon,
  SearchIcon,
  PlusIcon,
  NewChatIcon,
  StarIcon,
  ViewIcon,
  ChatIcon,
  StopIcon,
  VoiceWaveIcon,
  ArrowUpRightIcon
};

