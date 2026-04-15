import React, { useEffect, useRef } from 'react';
import './HeartAnimation.css';

const HeartAnimation = ({ size = 280, variant = 'hero' }) => {
  const ecgRef = useRef(null);

  useEffect(() => {
    const ecg = ecgRef.current;
    if (!ecg) return;
    const length = ecg.getTotalLength ? ecg.getTotalLength() : 600;
    ecg.style.strokeDasharray = `${length}`;
    ecg.style.strokeDashoffset = `${length}`;
    ecg.style.animation = 'ecgDraw 2.5s ease forwards 0.5s';
  }, []);

  if (variant === 'small') {
    return (
      <div className="heart-anim-small">
        <svg viewBox="0 0 80 80" width={60} height={60}>
          <defs>
            <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C62828" />
              <stop offset="100%" stopColor="#E53935" />
            </linearGradient>
          </defs>
          <path
            d="M40 65 C40 65 15 48 15 30 C15 21 22 14 31 14 C35 14 39 16 40 18 C41 16 45 14 49 14 C58 14 65 21 65 30 C65 48 40 65 40 65Z"
            fill="url(#heartGrad)"
            className="heart-beat-path"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="heart-animation-container" style={{ width: size, height: size }}>
      <svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" width={size} height={size}>
        <defs>
          <radialGradient id="bgGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(21,101,192,0.08)" />
            <stop offset="100%" stopColor="rgba(21,101,192,0.02)" />
          </radialGradient>
          <linearGradient id="heartFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E53935" />
            <stop offset="50%" stopColor="#C62828" />
            <stop offset="100%" stopColor="#8B0000" />
          </linearGradient>
          <linearGradient id="arteryLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1565C0" />
            <stop offset="100%" stopColor="#0D47A1" />
          </linearGradient>
          <linearGradient id="arteryRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C62828" />
            <stop offset="100%" stopColor="#8B0000" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <clipPath id="heartClip">
            <path d="M150 230 C150 230 70 185 70 130 C70 105 88 85 110 85 C126 85 140 94 150 100 C160 94 174 85 190 85 C212 85 230 105 230 130 C230 185 150 230 150 230Z"/>
          </clipPath>
        </defs>

        {/* Outer rings */}
        <circle cx="150" cy="150" r="130" fill="none" stroke="rgba(21,101,192,0.06)" strokeWidth="1" className="ring ring-1" />
        <circle cx="150" cy="150" r="110" fill="none" stroke="rgba(21,101,192,0.08)" strokeWidth="1" className="ring ring-2" />
        <circle cx="150" cy="150" r="90" fill="none" stroke="rgba(21,101,192,0.12)" strokeWidth="1.5" className="ring ring-3" />

        {/* Pulse ring */}
        <circle cx="150" cy="150" r="75" fill="rgba(198,40,40,0.04)" stroke="rgba(198,40,40,0.15)" strokeWidth="2" className="pulse-circle" />

        {/* Arteries / vessels */}
        <path d="M150 85 Q150 60 140 45 Q130 30 120 25" fill="none" stroke="url(#arteryLeft)" strokeWidth="4" strokeLinecap="round" opacity="0.6" className="vessel vessel-1" />
        <path d="M150 85 Q155 65 165 50 Q175 35 182 28" fill="none" stroke="url(#arteryRight)" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" className="vessel vessel-2" />
        <path d="M70 130 Q50 125 35 130 Q22 135 18 145" fill="none" stroke="url(#arteryLeft)" strokeWidth="5" strokeLinecap="round" opacity="0.5" className="vessel vessel-3" />
        <path d="M230 130 Q248 125 262 132 Q275 140 278 152" fill="none" stroke="url(#arteryRight)" strokeWidth="4.5" strokeLinecap="round" opacity="0.5" className="vessel vessel-4" />
        <path d="M150 230 Q150 255 148 270 Q146 282 148 290" fill="none" stroke="url(#arteryLeft)" strokeWidth="6" strokeLinecap="round" opacity="0.4" className="vessel vessel-5" />

        {/* Heart body */}
        <path
          d="M150 230 C150 230 70 185 70 130 C70 105 88 85 110 85 C126 85 140 94 150 100 C160 94 174 85 190 85 C212 85 230 105 230 130 C230 185 150 230 150 230Z"
          fill="url(#heartFill)"
          filter="url(#softGlow)"
          className="heart-body animate-heartbeat"
        />

        {/* Heart highlight */}
        <path
          d="M115 105 Q130 98 145 100 Q130 108 118 120 Q110 130 110 142 Q105 130 107 118 Z"
          fill="rgba(255,255,255,0.18)"
          clipPath="url(#heartClip)"
        />

        {/* Chambers */}
        <line x1="150" y1="100" x2="150" y2="205" stroke="rgba(0,0,0,0.2)" strokeWidth="1.5" clipPath="url(#heartClip)" />
        <path d="M100 145 Q150 140 200 145" fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="1.5" clipPath="url(#heartClip)" />

        {/* Blood flow drops */}
        <circle cx="150" cy="175" r="4" fill="rgba(255,255,255,0.3)" className="blood-drop drop-1" />
        <circle cx="135" cy="160" r="3" fill="rgba(255,255,255,0.2)" className="blood-drop drop-2" />
        <circle cx="165" cy="158" r="3.5" fill="rgba(255,255,255,0.25)" className="blood-drop drop-3" />

        {/* ECG line at bottom */}
        <path
          ref={ecgRef}
          d="M20 255 L55 255 L65 235 L75 275 L85 245 L95 265 L105 255 L140 255 L155 255 L165 235 L175 275 L185 245 L195 260 L205 255 L240 255 L280 255"
          fill="none"
          stroke="#1565C0"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
          filter="url(#glow)"
          className="ecg-line"
        />

        {/* Floating particles */}
        <circle cx="200" cy="75" r="3" fill="rgba(21,101,192,0.4)" className="particle p1" />
        <circle cx="90" cy="80" r="2.5" fill="rgba(198,40,40,0.4)" className="particle p2" />
        <circle cx="240" cy="175" r="2" fill="rgba(0,121,107,0.5)" className="particle p3" />
        <circle cx="55" cy="185" r="2.5" fill="rgba(21,101,192,0.3)" className="particle p4" />
      </svg>
    </div>
  );
};

export default HeartAnimation;