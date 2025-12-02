import React, { useEffect, useRef, useState, useCallback } from 'react';
import './VoiceSheet.css';
import { VoiceWaveIcon } from '../icons/Icons';

// Canvas-based Audio-responsive Wave Mesh 
const AudioWaveMesh = ({ audioLevel, audioHistory }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    let dpr = 1;
    let canvasWidth = 0;
    let canvasHeight = 0;
    
    const setCanvasSize = () => {
      dpr = window.devicePixelRatio || 1;
      const container = canvas.parentElement;
      canvasWidth = container.clientWidth || 400;
      canvasHeight = 500;
      canvas.width = canvasWidth * dpr;
      canvas.height = canvasHeight * dpr;
      canvas.style.width = `${canvasWidth}px`;
      canvas.style.height = `${canvasHeight}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };
    
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    const numHorizontalLines = 45;
    
    // Get wave displacement based on position, time, and audio
    const getWaveY = (x, baseY, t, audioVal, historyIndex) => {
      // Get audio value from history for this x position
      const histIdx = Math.floor((x / canvasWidth) * audioHistory.length);
      const localAudio = audioHistory[histIdx] || 0;
      const normalizedAudio = localAudio / 255;
      
      // Multiple wave frequencies for organic movement (slowed down)
      const wave1 = Math.sin(x * 0.012 + t * 0.004 + baseY * 0.02) * 25;
      const wave2 = Math.sin(x * 0.006 + t * 0.0025 - baseY * 0.015) * 18;
      const wave3 = Math.sin(x * 0.018 + t * 0.005 + baseY * 0.01) * 12;
      const wave4 = Math.cos(x * 0.009 - t * 0.003) * 15;
      
      // Audio reactivity - amplify waves based on audio level
      const audioBoost = 1 + normalizedAudio * 2.5;
      
      // Create a central "bump" that responds to overall audio level
      const centerX = canvasWidth * 0.4;
      const centerY = 100;
      const distX = (x - centerX) / 180;
      const distY = (baseY - centerY) / 80;
      const dist = Math.sqrt(distX * distX + distY * distY);
      const bump = Math.exp(-dist * dist * 0.4) * (40 + audioVal * 80) * Math.sin(t * 0.005);
      
      return baseY + (wave1 + wave2 + wave3 + wave4) * audioBoost + bump;
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      
      const currentAudio = audioLevel;
      const normalizedLevel = currentAudio / 255;
      
      // Draw horizontal flowing wave lines
      for (let i = 0; i < numHorizontalLines; i++) {
        const baseY = -20 + (i * 6.5);
        const progress = i / numHorizontalLines;
        const distFromCenter = Math.abs(0.5 - progress);
        
        // Lines near center are brighter and thicker
        const opacity = 0.12 + (1 - distFromCenter * 2) * 0.45 + normalizedLevel * 0.15;
        const lineWidth = 0.4 + (1 - distFromCenter * 2) * 0.8 + normalizedLevel * 0.3;
        
        ctx.beginPath();
        ctx.strokeStyle = `rgba(27, 131, 84, ${Math.min(opacity, 0.85)})`;
        ctx.lineWidth = Math.max(lineWidth, 0.3);
        
        for (let x = 0; x <= canvasWidth; x += 2) {
          const y = getWaveY(x/2, baseY, timeRef.current/5000, currentAudio/10, i);
          
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        
        ctx.stroke();
      }
      
      // Draw vertical mesh lines for 3D effect
      const numVerticalLines = 60;
      for (let i = 0; i < numVerticalLines; i++) {
        const baseX = -30 + (i * (canvasWidth + 60) / numVerticalLines);
        const progress = Math.abs((i / numVerticalLines) - 0.5) * 2;
        const opacity = 0.06 + (1 - progress) * 0.15 + normalizedLevel * 0.08;
        
        ctx.beginPath();
        ctx.strokeStyle = `rgba(27, 131, 84, ${opacity})`;
        ctx.lineWidth = 0.3;
        
        const points = [];
        for (let j = 0; j <= numHorizontalLines; j++) {
          const baseY = -20 + (j * 6.5);
          const xOffset = Math.sin(baseY * 0.04 + timeRef.current * 0.003) * 12;
          const x = baseX + xOffset;
          const y = getWaveY(x, baseY, timeRef.current, currentAudio, j);
          points.push({ x, y });
        }
        
        if (points.length > 2) {
          ctx.moveTo(points[0].x, points[0].y);
          for (let k = 1; k < points.length - 1; k++) {
            const xc = (points[k].x + points[k + 1].x) / 2;
            const yc = (points[k].y + points[k + 1].y) / 2;
            ctx.quadraticCurveTo(points[k].x, points[k].y, xc, yc);
          }
          ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);
        }
        
        ctx.stroke();
      }
      
      timeRef.current += 1;
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [audioLevel, audioHistory]);

  return (
    <canvas ref={canvasRef} className="wave-mesh-canvas" />
  );
};

const VoiceSheet = ({
  isRecording = false,
  duration = 0,
  onStop,
  rtl = false
}) => {
  const [audioLevel, setAudioLevel] = useState(0);
  const [audioHistory, setAudioHistory] = useState(new Array(64).fill(0));
  
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const animationFrameRef = useRef(null);
  const audioHistoryRef = useRef(new Array(64).fill(0));
  const smoothedLevelRef = useRef(0);
  const phaseRef = useRef(0);
  const hasAudioRef = useRef(false);

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Update audio history - shift left, add new sample on right
  const updateAudioHistory = useCallback((newSample) => {
    for (let i = 0; i < audioHistoryRef.current.length - 1; i++) {
      audioHistoryRef.current[i] = audioHistoryRef.current[i + 1];
    }
    audioHistoryRef.current[audioHistoryRef.current.length - 1] = newSample;
    setAudioHistory([...audioHistoryRef.current]);
  }, []);

  // Setup real audio analysis
  const setupAudioAnalysis = useCallback(async () => {
    try {
      console.log('Requesting microphone access...');
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false
        } 
      });
      console.log('Microphone access granted!');
      mediaStreamRef.current = stream;
      
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      analyserRef.current.smoothingTimeConstant = 0.3;
      
      const source = audioContextRef.current.createMediaStreamSource(stream);
      source.connect(analyserRef.current);
      
      const bufferLength = analyserRef.current.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      
      hasAudioRef.current = true;
      
      const captureAudio = () => {
        if (!hasAudioRef.current || !analyserRef.current) return;
        
        analyserRef.current.getByteFrequencyData(dataArray);
        
        // Get weighted average focusing on voice frequencies
        let sum = 0;
        let count = 0;
        for (let i = 2; i < bufferLength * 0.7; i++) {
          // Weight lower frequencies more (voice range)
          const weight = 1 + (1 - i / bufferLength) * 2;
          sum += dataArray[i] * weight;
          count += weight;
        }
        const average = sum / count;
        
        // Smooth the audio level
        smoothedLevelRef.current = smoothedLevelRef.current * 0.7 + average * 0.3;
        
        // Amplify for better visibility
        const amplifiedLevel = Math.min(smoothedLevelRef.current * 2.5, 255);
        
        setAudioLevel(amplifiedLevel);
        updateAudioHistory(amplifiedLevel);
        
        animationFrameRef.current = requestAnimationFrame(captureAudio);
      };
      
      captureAudio();
    } catch (error) {
      console.log('Audio access not available:', error.message);
      hasAudioRef.current = false;
      runIdleAnimation();
    }
  }, [updateAudioHistory]);

  // Idle animation when no audio input
  const runIdleAnimation = useCallback(() => {
    const animate = () => {
      if (hasAudioRef.current) return;
      
      phaseRef.current += 0.015;
      
      // Generate gentle wave pattern
      const idleValue = Math.sin(phaseRef.current) * 40 + 50 + Math.sin(phaseRef.current * 1.7) * 20;
      
      smoothedLevelRef.current = smoothedLevelRef.current * 0.95 + idleValue * 0.05;
      setAudioLevel(smoothedLevelRef.current);
      updateAudioHistory(smoothedLevelRef.current);
      
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    animate();
  }, [updateAudioHistory]);

  // Cleanup audio resources
  const cleanupAudio = useCallback(() => {
    hasAudioRef.current = false;
    
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  }, []);

  // Initialize on mount
  useEffect(() => {
    // Start idle animation first as fallback
    runIdleAnimation();
    
    // Try to setup real audio
    setupAudioAnalysis();
    
    return () => {
      cleanupAudio();
    };
  }, [runIdleAnimation, setupAudioAnalysis, cleanupAudio]);

  // Convert audioHistory to 5 frequency bands for the icon
  const getAudioLevelsForIcon = () => {
    if (!audioHistory || audioHistory.length === 0) {
      return [0.3, 0.5, 0.7, 0.5, 0.3];
    }
    
    const bandsPerBar = Math.floor(audioHistory.length / 5);
    const levels = [];
    
    for (let bar = 0; bar < 5; bar++) {
      const startIdx = bar * bandsPerBar;
      const endIdx = Math.min(startIdx + bandsPerBar, audioHistory.length);
      let sum = 0;
      
      for (let i = startIdx; i < endIdx; i++) {
        sum += audioHistory[i];
      }
      
      const avg = sum / (endIdx - startIdx);
      // Normalize to 0-1 range
      const normalized = Math.min(1, avg / 255);
      // Apply minimum threshold for visibility
      levels.push(Math.max(0.2, normalized));
    }
    
    return levels;
  };

  const iconAudioLevels = getAudioLevelsForIcon();

  return (
    <div className={`voice-sheet ${rtl ? 'rtl' : ''}`}>
      <div className="voice-sheet-background" />
      
      <div className="voice-sheet-mesh-container">
        <AudioWaveMesh audioLevel={audioLevel} audioHistory={audioHistory} />
        <div className="wave-gradient-fade" />
      </div>
      
      <div className="voice-sheet-content">
        <div className="voice-controls">
          <span className="voice-duration">{formatDuration(duration)}</span>
          
          <button className="voice-stop-btn" onClick={onStop}>
            <VoiceWaveIcon size={24} color="#ffffff" audioLevels={iconAudioLevels} />
            <span>Stop</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default VoiceSheet;
