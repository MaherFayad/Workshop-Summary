import React, { useState, useEffect, useRef, useCallback } from 'react';
import './ChatInput.css';
import { PlusIcon, VoiceWaveIcon, SendIcon } from '../icons/Icons';

// Custom hook for audio analysis - returns 5 frequency band levels
const useAudioAnalysis = (isActive) => {
  const [audioLevels, setAudioLevels] = useState([0.5, 0.6, 0.8, 0.6, 0.5]);
  const frameRef = useRef(0);
  const analyserRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const audioContextRef = useRef(null);
  const dataArrayRef = useRef(null);
  const amplitudeRef = useRef(0.5);

  useEffect(() => {
    if (!isActive) {
      return;
    }

    let running = true;
    
    // Animation loop
    const tick = () => {
      if (!running) return;
      
      frameRef.current++;
      const t = frameRef.current * 0.08; // Slightly slower for smoother feel
      
      // Get audio amplitude if available
      let amp = 0.5;
      if (analyserRef.current && dataArrayRef.current) {
        analyserRef.current.getByteTimeDomainData(dataArrayRef.current);
        let maxVal = 0;
        for (let i = 0; i < dataArrayRef.current.length; i++) {
          const v = Math.abs(dataArrayRef.current[i] - 128);
          if (v > maxVal) maxVal = v;
        }
        // 2x amplitude boost
        amp = Math.min(1, (maxVal / 128) * 4);
        // Smoother interpolation
        amplitudeRef.current = amplitudeRef.current * 0.6 + amp * 0.4;
        amp = amplitudeRef.current;
      }
      
      // Create animated levels with higher amplitude
      const base = 0.2 + amp * 0.8;
      const levels = [
        base * (0.4 + Math.sin(t * 0.9) * 0.6),
        base * (0.5 + Math.sin(t * 1.1 + 1) * 0.5),
        base * (0.6 + Math.sin(t * 1.3 + 2) * 0.4),
        base * (0.5 + Math.sin(t * 1.1 + 3) * 0.5),
        base * (0.4 + Math.sin(t * 0.9 + 4) * 0.6),
      ].map(v => Math.max(0.1, Math.min(1, v)));
      
      setAudioLevels(levels);
      requestAnimationFrame(tick);
    };
    
    tick();
    
    // Get mic access
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(stream => {
        if (!running) {
          stream.getTracks().forEach(t => t.stop());
          return;
        }
        mediaStreamRef.current = stream;
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
        analyserRef.current = audioContextRef.current.createAnalyser();
        analyserRef.current.fftSize = 256;
        const src = audioContextRef.current.createMediaStreamSource(stream);
        src.connect(analyserRef.current);
        dataArrayRef.current = new Uint8Array(analyserRef.current.fftSize);
      })
      .catch(() => {});

    return () => {
      running = false;
      mediaStreamRef.current?.getTracks().forEach(t => t.stop());
      if (audioContextRef.current?.state !== 'closed') {
        audioContextRef.current?.close();
      }
    };
  }, [isActive]);

  return audioLevels;
};

const ChatInput = ({ 
  rtl = false, 
  onSend, 
  onAttach, 
  onVoice,
  placeholder = "Type message...",
  isRecording = false 
}) => {
  const [message, setMessage] = useState('');
  const isTyping = message.length > 0;
  const audioLevels = useAudioAnalysis(isRecording);

  const handleSend = () => {
    if (message.trim()) {
      onSend?.(message);
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={`chat-input-wrapper ${rtl ? 'rtl' : ''}`}>
      <button className="chat-input-attachment" onClick={onAttach}>
        <PlusIcon size={24} color="#141B34" />
      </button>
      
      <div className="chat-input-container">
        <input
          type="text"
          className="chat-input"
          placeholder={rtl ? "...اكتب رسالتك" : placeholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          dir={rtl ? "rtl" : "ltr"}
        />
        
        <div className="chat-input-actions">
          {isTyping ? (
            <button className="chat-input-send" onClick={handleSend}>
              <SendIcon size={20} color="#ffffff" />
            </button>
          ) : (
            <button 
              className={`chat-input-voice ${isRecording ? 'recording' : ''}`} 
              onClick={onVoice}
            >
              <VoiceWaveIcon 
                size={24} 
                color={isRecording ? "#ffffff" : "#141B34"} 
                audioLevels={isRecording ? audioLevels : null}
              />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Voice Button Component (standalone) - matches Figma design with audio-reactive icon
export const VoiceButton = ({ active = false, onClick, label }) => {
  const audioLevels = useAudioAnalysis(active);
  
  return (
    <button className={`voice-button ${active ? 'active' : ''}`} onClick={onClick}>
      <VoiceWaveIcon 
        size={24} 
        color={active ? "#ffffff" : "#141B34"} 
        audioLevels={active ? audioLevels : null}
      />
      {active && label && <span className="voice-button-label">{label}</span>}
    </button>
  );
};

export default ChatInput;

