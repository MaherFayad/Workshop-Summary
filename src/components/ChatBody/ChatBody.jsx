import React from 'react';
import './ChatBody.css';
import { UserBubble, BotBubble } from '../BubbleChat/BubbleChat';
import Options from '../Options/Options';
import { TimelineCard } from '../Timeline/Timeline';

// AI Sparkles Icon for Empty State
const AISparklesIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 8L27 17L36 20L27 23L24 32L21 23L12 20L21 17L24 8Z" fill="#1b8354" stroke="#1b8354" strokeWidth="1"/>
    <path d="M36 24L37.5 28.5L42 30L37.5 31.5L36 36L34.5 31.5L30 30L34.5 28.5L36 24Z" fill="#1b8354" stroke="#1b8354" strokeWidth="0.5"/>
    <path d="M12 28L13.5 32.5L18 34L13.5 35.5L12 40L10.5 35.5L6 34L10.5 32.5L12 28Z" fill="#1b8354" stroke="#1b8354" strokeWidth="0.5"/>
  </svg>
);

const ChatBody = ({
  messages = [],
  isEmpty = false,
  rtl = false,
  onOptionSelect,
  onCopy,
  onRegenerate,
  onLike,
  onDislike
}) => {
  if (isEmpty) {
    return (
      <div className={`chat-body empty ${rtl ? 'rtl' : ''}`}>
        <div className="chat-body-empty">
          <div className="empty-dots-bg" />
          <div className="empty-blur-effect" />
          <div className="empty-content">
            <div className="empty-icon-wrapper">
              <AISparklesIcon />
            </div>
            <h2 className="empty-title">How can i assist you today!</h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`chat-body ${rtl ? 'rtl' : ''}`}>
      <div className="chat-body-messages">
        {messages.map((msg, index) => {
          if (msg.type === 'user') {
            return (
              <UserBubble
                key={index}
                message={msg.content}
                rtl={rtl}
              />
            );
          }
          
          if (msg.type === 'bot') {
            return (
              <BotBubble
                key={index}
                message={msg.content}
                rtl={rtl}
                showThinking={msg.showThinking}
                onCopy={() => onCopy?.(msg.id)}
                onRegenerate={() => onRegenerate?.(msg.id)}
                onLike={() => onLike?.(msg.id)}
                onDislike={() => onDislike?.(msg.id)}
                likeState={msg.likeState}
              >
                {msg.options && (
                  <Options
                    options={msg.options}
                    selectedId={msg.selectedOption}
                    rtl={rtl}
                    onSelect={(optionId) => onOptionSelect?.(msg.id, optionId)}
                  />
                )}
                {msg.timeline && (
                  <TimelineCard
                    title={msg.timeline.title}
                    subtitle={msg.timeline.subtitle}
                    items={msg.timeline.items}
                    rtl={rtl}
                  />
                )}
              </BotBubble>
            );
          }
          
          return null;
        })}
      </div>
    </div>
  );
};

export default ChatBody;

