/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { BookOpen, LogOut, User as UserIcon, Accessibility as AccessibilityIcon, Mic, MicOff, HelpCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { AccessibilityPanel } from './AccessibilityPanel';
import { AccessibilityHelpModal } from './AccessibilityHelpModal';
import { startVoiceRecognition, isVoiceRecognitionSupported } from '../services/voiceService';

export function Layout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout, accessibility } = useAppContext();
  const [showAccessibility, setShowAccessibility] = React.useState(false);
  const [showHelp, setShowHelp] = React.useState(false);
  const [isListening, setIsListening] = React.useState(false);
  const [voiceError, setVoiceError] = React.useState<string | null>(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = React.useState(false);
  const logoutButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const cancelConfirmRef = React.useRef<HTMLButtonElement | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    let recognition: any = null;
    let autoRestart = true;

    if (accessibility.enableVoiceCommands && !showAccessibility) {
      if (!isVoiceRecognitionSupported()) {
        setVoiceError('Voice commands are unavailable because this browser does not support Speech Recognition.');
        return;
      }

      const handleCommand = (text: string) => {
        const command = text.toLowerCase().trim();
        console.log('Voice Command received:', command);

        // Dispatch Custom Event for page-specific context
        window.dispatchEvent(new CustomEvent('edu-voice-command', { detail: { command } }));

        if (command.includes('dashboard')) {
          navigate(currentUser?.role === 'lecturer' ? '/lecturer' : '/student');
        } else if (command.includes('courses') || command.includes('course')) {
          navigate(currentUser?.role === 'lecturer' ? '/lecturer' : '/student');
        } else if (command.includes('assignments') || command.includes('assignment')) {
          navigate(currentUser?.role === 'lecturer' ? '/lecturer' : '/student');
        } else if (command.includes('accessibility') || command.includes('settings')) {
          setShowAccessibility(true);
        } else if (command.includes('help') || command.includes('support')) {
          setShowHelp(true);
        } else if (command.includes('home') || command.includes('go home')) {
          navigate('/');
        } else if (command.includes('logout') || command.includes('log out')) {
          setShowLogoutConfirm(true);
        }
      };

      const startListening = () => {
        if (!autoRestart || !accessibility.enableVoiceCommands || showAccessibility) {
          setIsListening(false);
          return;
        }

        recognition = startVoiceRecognition(
          handleCommand,
          () => {
            if (autoRestart && accessibility.enableVoiceCommands && !showAccessibility) {
              setTimeout(() => {
                startListening();
              }, 400);
            } else {
              setIsListening(false);
            }
          },
          {
            onResult: handleCommand,
            onStart: () => {
              setIsListening(true);
              setVoiceError(null);
            },
            onEnd: () => {
              if (autoRestart && accessibility.enableVoiceCommands && !showAccessibility) {
                setTimeout(() => {
                  startListening();
                }, 400);
              } else {
                setIsListening(false);
              }
            },
            onError: (friendlyError, event) => {
              console.warn('Voice Commands Speech Error:', friendlyError);
              if (event && event.error === 'not-allowed') {
                autoRestart = false;
                setVoiceError('Microphone permission belongs to voice commands was denied. Please allow mic access in your browser settings.');
              } else if (event && event.error === 'no-speech') {
                // Ignore no speech, benign for background loop
              } else {
                setVoiceError(friendlyError);
              }
              setIsListening(false);
            }
          }
        );
      };

      startListening();
    } else {
      setIsListening(false);
    }

    return () => {
      autoRestart = false;
      if (recognition) {
        try {
          recognition.abort();
        } catch (e) {}
      }
    };
  }, [accessibility.enableVoiceCommands, showAccessibility, currentUser]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showLogoutConfirm) {
        setShowLogoutConfirm(false);
        logoutButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showLogoutConfirm]);

  React.useEffect(() => {
    if (showLogoutConfirm) {
      document.body.style.overflow = 'hidden';
      const focusTimeout = setTimeout(() => {
        cancelConfirmRef.current?.focus();
      }, 50);
      return () => {
        clearTimeout(focusTimeout);
        document.body.style.overflow = '';
      };
    }
  }, [showLogoutConfirm]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const accessibilityClasses = [
    accessibility?.largeText ? 'large-text' : '',
    accessibility?.highContrast ? 'high-contrast' : '',
    accessibility?.simplifiedUI ? 'simplified-ui' : '',
    accessibility?.largeTargets ? 'large-targets' : '',
  ].join(' ');

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${accessibilityClasses}`}>
      <nav className="sticky top-0 left-0 right-0 z-50 bg-white/30 backdrop-blur-md border-b border-slate-200/20 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <Link to="/" className="flex items-center gap-3 group focus:outline-none" aria-label="EduAble Home">
              <div className="bg-academic-blue/10 p-2 rounded-xl group-hover:bg-academic-blue/20 transition-all">
                <BookOpen className="w-6 h-6 text-academic-blue transition-transform group-hover:rotate-12" aria-hidden="true" />
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-slate-800">EduAble</span>
            </Link>

            <div className="flex items-center gap-4 sm:gap-8">
              {/* Desktop Nav Links */}
              {currentUser && currentUser.role === 'lecturer' && (
                <div className="hidden md:flex items-center gap-8 mr-4">
                  <Link to="/lecturer" className="text-sm font-bold text-slate-600 hover:text-academic-blue transition-colors">
                    Dashboard
                  </Link>
                </div>
              )}

              {accessibility.enableVoiceCommands && (
                <div 
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest transition-all ${
                    isListening ? 'bg-green-500/20 text-green-600 animate-pulse shadow-sm' : 'bg-slate-100 text-slate-400'
                  }`}
                  title={isListening ? 'Listening for commands...' : 'Voice commands standby'}
                >
                  {isListening ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                  <span className="hidden lg:inline">Voice Control</span>
                </div>
              )}
              {currentUser ? (
                <>
                  <div className="hidden md:flex items-center gap-3 bg-slate-100/50 px-4 py-2 rounded-xl border border-slate-200/50">
                    <div className="bg-academic-blue/10 p-1 rounded-lg">
                      <UserIcon className="w-4 h-4 text-academic-blue" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col -space-y-1">
                      <span className="text-xs font-bold leading-tight tracking-tight text-slate-700">
                        {currentUser.name}
                      </span>
                      <span className="opacity-60 capitalize text-[9px] font-extrabold tracking-widest text-slate-500 uppercase">
                        {currentUser.role}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowHelp(true)}
                      className="flex items-center gap-2 hover:bg-slate-100 rounded-xl px-3 py-2 transition-all font-bold text-xs text-slate-600 focus:outline-none focus:ring-2 focus:ring-academic-blue/20"
                      title="Accessibility Help Support"
                      aria-label="Open accessibility help"
                    >
                      <HelpCircle className="w-4 h-4 text-slate-500" aria-hidden="true" />
                      <span className="hidden lg:inline">Help</span>
                    </button>

                    <button
                      onClick={() => setShowAccessibility(true)}
                      className="flex items-center gap-2 hover:bg-slate-100 rounded-xl px-3 py-2 transition-all font-bold text-xs text-slate-600 focus:outline-none focus:ring-2 focus:ring-academic-blue/20"
                      title="Accessibility Settings"
                      aria-label="Open accessibility settings"
                    >
                      <AccessibilityIcon className="w-4 h-4 text-slate-500" aria-hidden="true" />
                      <span className="hidden lg:inline">Settings</span>
                    </button>

                    <button
                      ref={logoutButtonRef}
                      onClick={() => setShowLogoutConfirm(true)}
                      className="flex items-center gap-2 hover:bg-rose-50 text-rose-600 rounded-xl px-3 py-2 transition-all font-bold text-xs focus:outline-none focus:ring-2 focus:ring-rose-200"
                      aria-label="Sign out of EduAble"
                    >
                      <LogOut className="w-4 h-4" aria-hidden="true" />
                      <span className="hidden lg:inline">Sign Out</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-4 sm:gap-6">
                  <button
                    onClick={() => setShowHelp(true)}
                    className="text-slate-500 hover:text-academic-blue transition-colors focus:outline-none focus:ring-2 focus:ring-academic-blue/10 rounded-xl p-2 bg-slate-100 hover:bg-white mr-1"
                    title="Accessibility Help"
                    aria-label="Open accessibility help"
                  >
                    <HelpCircle className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    onClick={() => setShowAccessibility(true)}
                    className="text-slate-500 hover:text-academic-blue transition-colors focus:outline-none focus:ring-2 focus:ring-academic-blue/10 rounded-xl p-2 bg-slate-100 hover:bg-white"
                    aria-label="Open accessibility settings"
                  >
                    <AccessibilityIcon className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <Link
                    to="/login"
                    className="text-sm font-extrabold text-slate-700 hover:text-academic-blue transition-colors py-2 focus:outline-none"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="edu-button-primary !px-6 !py-2.5 !text-sm"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-7xl mx-auto p-6 sm:p-8 lg:p-12">
        {/* Voice Error Banner */}
        {voiceError && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-100 text-rose-700 font-semibold text-sm rounded-xl flex items-center justify-between shadow-sm" role="alert" aria-live="assertive">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-rose-500 rounded-full shrink-0" />
              <span>{voiceError}</span>
            </div>
            <button 
              onClick={() => setVoiceError(null)} 
              className="text-rose-500 hover:text-rose-700 text-xs font-bold font-mono px-2 py-1 rounded hover:bg-rose-100 transition-colors"
              aria-label="Dismiss message"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Voice Command Active Status Notification */}
        {accessibility.enableVoiceCommands && isListening && (
          <div 
            className="mb-6 p-3 bg-green-50 border border-green-100/50 text-green-700 rounded-xl text-xs font-bold flex items-center gap-2.5 shadow-xs"
            role="status"
            aria-live="polite"
          >
            <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping shrink-0" />
            <span>Voice commands are active. Speak clearly: "Open Dashboard", "Open Courses", "Open Assignments", "Open Accessibility Settings", "Go Home", or "Log Out".</span>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          {children}
        </motion.div>
      </main>

      <AnimatePresence>
        {showAccessibility && <AccessibilityPanel onClose={() => setShowAccessibility(false)} />}
        {showHelp && <AccessibilityHelpModal onClose={() => setShowHelp(false)} />}
        {showLogoutConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
              onClick={() => {
                setShowLogoutConfirm(false);
                logoutButtonRef.current?.focus();
              }}
            />
            
            {/* Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 border border-slate-100 z-10 space-y-6"
              role="dialog"
              aria-modal="true"
              aria-labelledby="logout-dialog-title"
              aria-describedby="logout-dialog-description"
            >
              <div className="text-center space-y-2">
                <h3 id="logout-dialog-title" className="text-xl font-bold text-slate-800">
                  Sign Out
                </h3>
                <p id="logout-dialog-description" className="text-slate-500 font-medium text-sm leading-relaxed">
                  Are you sure you want to sign out of EduAble?
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  ref={cancelConfirmRef}
                  type="button"
                  onClick={() => {
                    setShowLogoutConfirm(false);
                    logoutButtonRef.current?.focus();
                  }}
                  className="flex-1 py-3 px-4 rounded-xl border border-slate-200 font-bold text-sm text-slate-600 hover:bg-slate-50 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-academic-blue/20"
                  aria-label="Cancel sign out"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowLogoutConfirm(false);
                    handleLogout();
                  }}
                  className="flex-1 py-3 px-4 rounded-xl bg-rose-600 text-white font-bold text-sm hover:bg-rose-700 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-rose-200"
                  aria-label="Confirm sign out"
                >
                  Sign Out
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer className="bg-white/50 backdrop-blur-md border-t border-slate-200 py-10 text-center text-slate-400 text-xs font-bold tracking-widest uppercase">
        <p>© {new Date().getFullYear()} EduAble. Empowering modern education.</p>
      </footer>
    </div>
  );
}
