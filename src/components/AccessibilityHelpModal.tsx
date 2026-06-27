/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Eye, Type, Volume2, Mic, Keyboard, BookOpen, AlertCircle, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useAppContext } from '../context/AppContext';
import { ReadAloudControls } from './ReadAloudControls';

interface AccessibilityHelpModalProps {
  onClose: () => void;
}

export function AccessibilityHelpModal({ onClose }: AccessibilityHelpModalProps) {
  const { accessibility } = useAppContext();
  const modalRef = React.useRef<HTMLDivElement>(null);
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);

  // Prevent background scrolling of the parent frame
  React.useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  // Keyboard navigation & Focus Trapping
  React.useEffect(() => {
    if (closeButtonRef.current) {
      closeButtonRef.current.focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusableElementsString = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
        const focusableElements = modalRef.current.querySelectorAll(focusableElementsString);
        if (focusableElements.length === 0) {
          e.preventDefault();
          return;
        }

        const firstFocusableElement = focusableElements[0] as HTMLElement;
        const lastFocusableElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (e.shiftKey) {
          // Shift + Tab
          if (document.activeElement === firstFocusableElement) {
            lastFocusableElement.focus();
            e.preventDefault();
          }
        } else {
          // Tab
          if (document.activeElement === lastFocusableElement) {
            firstFocusableElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const isDarkMode = accessibility.highContrast;

  const features = [
    {
      id: 'high-contrast',
      title: 'High Contrast Mode',
      icon: <Eye className="w-5 h-5 text-indigo-500" />,
      description: 'Changes the page theme to a high-contrast palette (light text on custom pitch black blocks) to maximize visibility and outlines.',
      whoItHelps: 'Students with low vision, color blindness, visually-induced sensory sensitivities, or reading in bright ambient conditions.',
      instructions: 'Open the Accessibility Settings (wheelchair icon) in the navigation bar and toggle "High Contrast".',
    },
    {
      id: 'large-text',
      title: 'Large Text Mode',
      icon: <Type className="w-5 h-5 text-blue-500" />,
      description: 'Consistently scales up headers, labels, descriptions, and buttons across the portal so they are comfortable to read.',
      whoItHelps: 'Visually impaired readers, or anyone suffering from near-sightedness or reading fatigue.',
      instructions: 'Go to Accessibility Settings in the header, and toggle "Large Text". Font scales are updated universally.',
    },
    {
      id: 'dyslexia-font',
      title: 'Dyslexia-Friendly Typography Layout',
      icon: <BookOpen className="w-5 h-5 text-emerald-500" />,
      description: 'Leverages the geometric Inter typeface with extended character spacing, clean tracking, and robust line height to prevent letter-swapping and line crowding.',
      whoItHelps: 'Readers with light-to-moderate dyslexia, ADHD, or word processing preferences.',
      instructions: 'Equipped by default across all dashboards. Combine with "Large Text" or "Simplified UI" for maximum clarity.',
    },
    {
      id: 'voice-control',
      title: 'Voice Typing & Dictation Commands',
      icon: <Mic className="w-5 h-5 text-red-500" />,
      description: 'Enables users to dictation-type course descriptions and lecture summaries or execute simple control commands hands-free.',
      whoItHelps: 'Users with physical/motor restrictions, temporary arm injuries, or cognitive conditions affecting physical typing speed.',
      instructions: 'Enable "Voice Commands" or "Voice Typing" in settings. Click the microphone button next to inputs to start spelling, or speak simple macros like "Dashboard" or "Log out" when the microphone indicator is pulsing.',
    },
    {
      id: 'screen-reader',
      title: 'Text-to-Speech (TTS) Screen Reader',
      icon: <Volume2 className="w-5 h-5 text-purple-500" />,
      description: 'An intelligent local Speech synthesis utility that reads page segments, active lectures, and interactive items as you interact or hover.',
      whoItHelps: 'Students with serious vision deficits, non-native English speakers, or auditory learners.',
      instructions: 'Activate "Screen Reader (TTS)" from the Settings panel. Standard layout labels and summaries will be narrated sequentially.',
    },
    {
      id: 'keyboard-navigation',
      title: 'Keyboard Navigation & Focus Control',
      icon: <Keyboard className="w-5 h-5 text-amber-500" />,
      description: 'Complete physical navigation of materials without a pointer device. Direct and predictable keyboard action triggers on all screens.',
      whoItHelps: 'Motor-impaired users, screen-reader dependencies, and power-users with cursor preferences.',
      instructions: 'Tap "Tab" to shift forward, "Shift + Tab" to shift backward, "Enter" or "Space" to select buttons/toggles, and "Escape" to exit dialog panels instantly.',
    },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6" role="dialog" aria-modal="true" aria-labelledby="accessibility-help-title">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Main Container */}
      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className={`w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl shadow-2xl relative z-10 border border-slate-200/50 overflow-hidden transition-all duration-200 ${
          isDarkMode 
            ? 'bg-black text-white border-white' 
            : 'bg-white text-slate-800'
        }`}
      >
        {/* Header */}
        <div className={`p-6 border-b flex justify-between items-center shrink-0 ${
          isDarkMode ? 'border-white bg-black' : 'border-slate-150 bg-slate-50/50'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${isDarkMode ? 'bg-white/10 text-white' : 'bg-academic-blue/15 text-academic-blue'}`}>
              <HelpCircle className="w-6 h-6 animate-pulse" aria-hidden="true" />
            </div>
            <div>
              <h2 id="accessibility-help-title" className={`text-xl font-black tracking-tight ${
                isDarkMode ? 'text-white' : 'text-slate-800'
              }`}>
                Accessibility Support System
              </h2>
              <p className={`text-xs font-semibold mt-0.5 tracking-tight ${
                isDarkMode ? 'text-slate-300' : 'text-slate-500'
              }`}>
                Comprehensive educational guidelines for EduAble features
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            onClick={onClose}
            className={`p-2.5 rounded-xl transition-all cursor-pointer focus:outline-none focus:ring-2 ${
              isDarkMode 
                ? 'text-white hover:text-black hover:bg-white border border-white' 
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100 focus:ring-academic-blue/20'
            }`}
            aria-label="Close Accessibility Help"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

         {/* Scrollable Content */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 scrollbar-thin">
          <div className={`p-4 rounded-xl border flex flex-col gap-2.5 ${
            isDarkMode 
              ? 'bg-white/5 border-white text-slate-200' 
              : 'bg-indigo-50/40 border-indigo-100 text-slate-600'
          }`}>
            <div className="flex gap-3.5 items-start">
              <AlertCircle className={`w-5 h-5 shrink-0 mt-0.5 ${isDarkMode ? 'text-white' : 'text-academic-indigo'}`} aria-hidden="true" />
              <div className="text-xs leading-relaxed font-medium">
                <strong className={isDarkMode ? 'text-white' : 'text-academic-indigo'}>Welcome to EduAble Support!</strong> We engineered this platform to keep online learning perfectly accessible for everyone. Choose standard presets, speak directly to your dashboard, or access material using screen-reader tools. Let this manual guide you through how to navigate fluently.
              </div>
            </div>
            <div className="self-end shrink-0">
              <ReadAloudControls text="Welcome to EduAble Support! We engineered this platform to keep online learning perfectly accessible for everyone. Choose standard presets, speak directly to your dashboard, or access material using screen-reader tools. Let this manual guide you through how to navigate fluently." label="Read Welcome Guide" />
            </div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((f) => (
              <div 
                key={f.id} 
                className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                  isDarkMode 
                    ? 'border-white bg-black/40 hover:bg-white/5' 
                    : 'border-slate-100 bg-slate-50/30 hover:border-indigo-100 hover:bg-white hover:shadow-soft'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg shrink-0 ${isDarkMode ? 'bg-white/10 text-white' : 'bg-slate-100/80'}`}>
                        {f.icon}
                      </div>
                      <h3 className={`font-black text-sm tracking-tight ${isDarkMode ? 'text-white font-extrabold' : 'text-slate-800'}`}>
                        {f.title}
                      </h3>
                    </div>
                  </div>

                  <p className={`text-xs leading-relaxed mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-500 font-medium'}`}>
                    {f.description}
                  </p>

                  <div className="mb-4">
                    <ReadAloudControls text={`${f.title}: ${f.description}. Who it helps: ${f.whoItHelps}. Instructions: ${f.instructions}`} label={`Read ${f.title}`} />
                  </div>
                </div>

                <div className="space-y-2 border-t pt-4 border-dashed border-slate-200/50">
                  <div className="text-[10px] leading-tight">
                    <span className={`font-black uppercase tracking-wider ${isDarkMode ? 'text-white' : 'text-indigo-600'}`}>Who it helps: </span>
                    <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>{f.whoItHelps}</span>
                  </div>
                  <div className="text-[10px] leading-tight">
                    <span className={`font-black uppercase tracking-wider ${isDarkMode ? 'text-white' : 'text-slate-700'}`}>How to use: </span>
                    <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>{f.instructions}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className={`p-5 text-center border-t shrink-0 ${
          isDarkMode 
            ? 'border-white bg-black text-slate-300' 
            : 'bg-slate-50 border-slate-100 text-slate-500 font-semibold'
        }`}>
          <p className="text-[10px] uppercase tracking-widest">
            EduAble Support Manual • Empowering equal education for all
          </p>
        </div>
      </motion.div>
    </div>
  );
}
