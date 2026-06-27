/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, Play, Pause, Square, AlertCircle } from 'lucide-react';

interface ReadAloudControlsProps {
  text: string;
  className?: string;
  label?: string;
}

export function ReadAloudControls({ text, className = '', label = 'Read Aloud' }: ReadAloudControlsProps) {
  const [speechSupported, setSpeechSupported] = useState(true);
  const [status, setStatus] = useState<'idle' | 'speaking' | 'paused'>('idle');
  const [announcement, setAnnouncement] = useState('');
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    try {
      if (typeof window === 'undefined' || !window.speechSynthesis || !('SpeechSynthesisUtterance' in window)) {
        setSpeechSupported(false);
      }
    } catch (e) {
      setSpeechSupported(false);
    }

    return () => {
      try {
        if (window.speechSynthesis) {
          window.speechSynthesis.cancel();
        }
      } catch (e) {
        // Suppress errors during unmount in sandboxed frames
      }
    };
  }, []);

  // Update status based on browser Synthesis state periodically
  useEffect(() => {
    if (!speechSupported) return;

    const interval = setInterval(() => {
      try {
        if (!window.speechSynthesis) return;
        
        const speaking = window.speechSynthesis.speaking;
        const paused = window.speechSynthesis.paused;

        if (!speaking) {
          setStatus('idle');
        } else if (paused) {
          setStatus('paused');
        } else {
          setStatus('speaking');
        }
      } catch (e) {
        setStatus('idle');
      }
    }, 200);

    return () => clearInterval(interval);
  }, [speechSupported]);

  const speak = () => {
    if (!speechSupported || typeof window === 'undefined' || !window.speechSynthesis || !('SpeechSynthesisUtterance' in window)) return;

    try {
      window.speechSynthesis.cancel();

      // Clean up the text: remove HTML tags, extra whitespaces
      const cleanText = text.replace(/<[^>]*>/g, '').trim();
      if (!cleanText) return;

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utteranceRef.current = utterance;

      utterance.onstart = () => {
        setStatus('speaking');
        setAnnouncement('Now speaking the content aloud.');
      };

      utterance.onend = () => {
        setStatus('idle');
        setAnnouncement('Speech reading finished.');
      };

      utterance.onerror = (e) => {
        console.error('Speech synthesis error:', e);
        setStatus('idle');
        setAnnouncement('Speech reading encountered an error.');
      };

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn('Speech synthesis failed:', err);
    }
  };

  const handlePause = () => {
    try {
      if (!speechSupported || !window.speechSynthesis) return;
      window.speechSynthesis.pause();
      setStatus('paused');
      setAnnouncement('Speech paused.');
    } catch (e) {
      console.warn('Speech pause failed:', e);
    }
  };

  const handleResume = () => {
    try {
      if (!speechSupported || !window.speechSynthesis) return;
      window.speechSynthesis.resume();
      setStatus('speaking');
      setAnnouncement('Speech resumed.');
    } catch (e) {
      console.warn('Speech resume failed:', e);
    }
  };

  const handleStop = () => {
    try {
      if (!speechSupported || !window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      setStatus('idle');
      setAnnouncement('Speech stopped.');
    } catch (e) {
      console.warn('Speech cancel failed:', e);
    }
  };

  if (!speechSupported) {
    return (
      <div className="flex items-center gap-1.5 text-xs text-rose-500 font-semibold p-1.5 rounded-lg bg-rose-50/50 border border-rose-100" role="alert">
        <AlertCircle className="w-4 h-4" />
        <span>Read aloud not supported in browser</span>
      </div>
    );
  }

  return (
    <div className={`inline-flex flex-wrap items-center gap-2 p-2 bg-slate-50 border border-slate-200/60 rounded-xl max-w-full ${className}`}>
      {/* Hidden announcer to read statuses dynamically to screen readers */}
      <span className="sr-only" role="status" aria-live="polite">
        {announcement}
      </span>

      {status === 'idle' ? (
        <button
          onClick={speak}
          className="flex items-center gap-2 px-3.5 py-1.5 bg-academic-blue hover:bg-academic-blue/90 text-white font-extrabold text-xs rounded-lg shadow-sm cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-academic-blue/30"
          aria-label={`${label}, read text description aloud`}
        >
          <Volume2 className="w-4 h-4 animate-bounce" />
          <span>{label}</span>
        </button>
      ) : (
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-[10px] font-black tracking-widest uppercase text-slate-400 mr-2 shrink-0 animate-pulse flex items-center gap-1">
            <span className={`w-2 h-2 rounded-full ${status === 'paused' ? 'bg-amber-400' : 'bg-green-500 animate-ping'}`} />
            <span>{status === 'paused' ? 'Paused' : 'Speaking...'}</span>
          </span>

          {status === 'speaking' ? (
            <button
              onClick={handlePause}
              className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-md transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              title="Pause speech"
              aria-label="Pause speech"
            >
              <Pause className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleResume}
              className="p-1.5 text-green-600 hover:bg-green-50 rounded-md transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500/20"
              title="Resume speech"
              aria-label="Resume speech"
            >
              <Play className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={handleStop}
            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-500/20"
            title="Stop speech"
            aria-label="Stop speech"
          >
            <Square className="w-4 h-4 fill-rose-600" />
          </button>
        </div>
      )}
    </div>
  );
}
