import React, { useState } from 'react';
import './BubbleChat.css';
import { StarsIcon, CopyIcon, RefreshIcon, ThumbUpIcon, ThumbDownIcon } from '../icons/Icons';
import ThinkingProcess from '../ThinkingProcess/ThinkingProcess';

// User Message Bubble
export const UserBubble = ({ message, rtl = false }) => {
  return (
    <div className={`bubble-chat user ${rtl ? 'rtl' : ''}`}>
      <div className="bubble-content user-bubble">
        <span className="bubble-label">You</span>
        <p className="bubble-message">{message}</p>
      </div>
    </div>
  );
};

// Bot Message Bubble
export const BotBubble = ({ 
  message, 
  rtl = false,
  showThinking = true,
  thinkingExpanded: externalExpanded,
  thinkingSteps = [],
  onToggleThinking,
  onCopy,
  onRegenerate,
  onLike,
  onDislike,
  likeState = null, // 'like' | 'dislike' | null
  children
}) => {
  // Internal state for thinking toggle (used when no external control provided)
  const [internalExpanded, setInternalExpanded] = useState(false);
  
  // Use external state if provided, otherwise use internal state
  const isExpanded = externalExpanded !== undefined ? externalExpanded : internalExpanded;
  const handleToggle = onToggleThinking || (() => setInternalExpanded(!internalExpanded));

  return (
    <div className={`bubble-chat bot ${rtl ? 'rtl' : ''}`}>
      <div className="bot-avatar">
        <StarsIcon size={10.667} color="#1b8354" />
      </div>
      <div className="bubble-content bot-bubble">
        {showThinking && (
          <ThinkingProcess
            rtl={rtl}
            isOpen={isExpanded}
            onToggle={handleToggle}
            steps={thinkingSteps}
          />
        )}
        
        <div className="bot-response">
          <p className="bubble-message">{message}</p>
          {children}
        </div>
        
        <div className="bubble-actions">
          <div className="action-group">
            <button className="action-btn" onClick={onCopy} title="Copy">
              <CopyIcon size={24} color="#141B34" />
            </button>
            <button className="action-btn" onClick={onRegenerate} title="Regenerate">
              <RefreshIcon size={24} color="#141B34" />
            </button>
          </div>
          <LikeButtons 
            likeState={likeState}
            onLike={onLike}
            onDislike={onDislike}
          />
        </div>
      </div>
    </div>
  );
};

// Like/Dislike Buttons Component
export const LikeButtons = ({ likeState = null, onLike, onDislike, size = 24 }) => {
  return (
    <div className="like-buttons">
      <button 
        className={`action-btn ${likeState === 'like' ? 'active' : ''}`} 
        onClick={onLike}
        title="Like"
      >
        <ThumbUpIcon 
          size={size} 
          color={likeState === 'like' ? "#1b8354" : "#141B34"} 
          filled={likeState === 'like'}
        />
      </button>
      <button 
        className={`action-btn ${likeState === 'dislike' ? 'active' : ''}`} 
        onClick={onDislike}
        title="Dislike"
      >
        <ThumbDownIcon 
          size={size} 
          color={likeState === 'dislike' ? "#dc2626" : "#141B34"} 
          filled={likeState === 'dislike'}
        />
      </button>
    </div>
  );
};

export default { UserBubble, BotBubble, LikeButtons };

