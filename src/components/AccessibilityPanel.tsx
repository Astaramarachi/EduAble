/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Type, Eye, Layers, MousePointer2, Volume2, Mic, Command } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion } from 'motion/react';

interface AccessibilityPanelProps {
  onClose: () => void;
}

export function AccessibilityPanel({ onClose }: AccessibilityPanelProps) {
  const { accessibility, updateAccessibility } = useAppContext();

  // Handle locking background page scroll
  React.useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  // Keyboard accessibility: Close modal on press of Escape key
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const settings = [
    {
      id: 'largeText',
      label: 'Large Text',
      description: 'Increase font sizes for better readability.',
      icon: <Type className="w-5 h-5" />,
      value: accessibility.largeText,
    },
    {
      id: 'highContrast',
      label: 'High Contrast',
      description: 'Strong contrast for better visibility.',
      icon: <Eye className="w-5 h-5" />,
      value: accessibility.highContrast,
    },
    {
      id: 'simplifiedUI',
      label: 'Simplified UI',
      description: 'Reduces visual clutter and animations.',
      icon: <Layers className="w-5 h-5" />,
      value: accessibility.simplifiedUI,
    },
    {
      id: 'largeTargets',
      label: 'Large Targets',
      description: 'Increases size of buttons and clickable areas.',
      icon: <MousePointer2 className="w-5 h-5" />,
      value: accessibility.largeTargets,
    },
    {
      id: 'enableTTS',
      label: 'Screen Reader (TTS)',
      description: 'Read page content and buttons aloud.',
      icon: <Volume2 className="w-5 h-5" />,
      value: accessibility.enableTTS,
    },
    {
      id: 'enableVoiceInput',
      label: 'Voice Typing',
      description: 'Fill forms using your voice.',
      icon: <Mic className="w-5 h-5" />,
      value: accessibility.enableVoiceInput,
    },
    {
      id: 'enableVoiceCommands',
      label: 'Voice Commands',
      description: 'Navigate the app using voice shortcuts.',
      icon: <Command className="w-5 h-5" />,
      value: accessibility.enableVoiceCommands,
    },
  ];

  const isDarkMode = accessibility.highContrast;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className={`w-full max-w-lg max-h-[85vh] relative z-10 flex flex-col rounded-2xl overflow-hidden shadow-2xl transition-all duration-200 ${
          isDarkMode 
            ? 'bg-black border-2 border-white text-white' 
            : 'bg-white text-slate-800'
        }`}
        role="dialog"
        aria-labelledby="accessibility-title"
      >
        <div className={`p-6 border-b flex justify-between items-center shrink-0 ${
          isDarkMode 
            ? 'border-white bg-black' 
            : 'border-slate-100 bg-slate-50/50'
        }`}>
          <h2 id="accessibility-title" className={`text-xl font-bold flex items-center gap-2 ${
            isDarkMode ? 'text-white' : 'text-academic-blue'
          }`}>
            Accessibility Settings
          </h2>
          <button
            onClick={onClose}
            className={`transition-colors p-2 rounded-lg focus:outline-none focus:ring-2 ${
              isDarkMode 
                ? 'text-white hover:text-black hover:bg-white border border-white focus:ring-white' 
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100 focus:ring-academic-blue/25'
            }`}
            aria-label="Close accessibility panel"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto scrollbar-thin space-y-6 flex-1">
          {settings.map((s) => (
            <div key={s.id} className="flex items-start justify-between gap-4">
              <div className="flex gap-4">
                <div className={`p-2 rounded-lg shrink-0 ${
                  isDarkMode
                    ? (s.value ? 'bg-white text-black border border-white' : 'bg-black border border-white text-white')
                    : (s.value ? 'bg-[#4F46E5] text-white' : 'bg-slate-100 text-slate-400')
                }`}>
                  {s.icon}
                </div>
                <div>
                  <label htmlFor={s.id} className={`font-bold block text-sm ${
                    isDarkMode ? 'text-white' : 'text-slate-800'
                  }`}>
                    {s.label}
                  </label>
                  <p className={`text-xs mt-0.5 ${
                    isDarkMode ? 'text-slate-300' : 'text-slate-500'
                  }`}>{s.description}</p>
                </div>
              </div>
              <button
                id={s.id}
                role="switch"
                aria-checked={s.value}
                onClick={() => updateAccessibility({ [s.id]: !s.value })}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  isDarkMode
                    ? (s.value ? 'bg-white border border-white focus:ring-white' : 'bg-black border border-white focus:ring-white')
                    : (s.value ? 'bg-[#4F46E5] focus:ring-[#4F46E5]' : 'bg-slate-200 focus:ring-slate-350')
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full transition-all duration-200 ${
                    isDarkMode
                      ? (s.value ? 'bg-black translate-x-6' : 'bg-white translate-x-1')
                      : `bg-white ${s.value ? 'translate-x-6' : 'translate-x-1'}`
                  }`}
                />
              </button>
            </div>
          ))}
        </div>

        <div className={`p-6 border-t text-center shrink-0 ${
          isDarkMode 
            ? 'border-white bg-black text-slate-300' 
            : 'bg-slate-50 border-slate-100 text-slate-400'
        }`}>
          <p className="text-xs">
            These settings are saved to your device and persist across sessions.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
