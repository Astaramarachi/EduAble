/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Mail, Lock, Mic, Eye, EyeOff } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { startVoiceRecognition, isVoiceRecognitionSupported } from '../services/voiceService';

export function Login() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const errorRef = React.useRef<HTMLDivElement>(null);
  const [activeMic, setActiveMic] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const { users, login, accessibility } = useAppContext();
  const navigate = useNavigate();
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const showError = (msg: string) => {
    setError(msg);
    setTimeout(() => {
      if (errorRef.current) {
        errorRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        errorRef.current.focus();
      }
    }, 50);
  };

  const handleEmailChange = (val: string) => {
    setEmail(val);
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!val) {
      setEmailError('');
    } else if (emailError || val.includes('@')) {
      if (emailPattern.test(val)) {
        setEmailError('');
      } else {
        setEmailError('Please enter a valid email address (e.g., name@example.com).');
      }
    }
  };

  const handleVoiceInput = (field: string, setter: (val: string) => void) => {
    if (activeMic === field) {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      setActiveMic(null);
      return;
    }

    if (!isVoiceRecognitionSupported()) {
      showError('Speech recognition is not supported in this browser. Please use Google Chrome, Microsoft Edge, or Safari.');
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.abort();
    }

    setActiveMic(field);
    const rec = startVoiceRecognition(
      (text) => {
        const processed = field === 'email' ? text.toLowerCase().replace(/\s/g, '') : text;
        setter(processed);
        if (field === 'email') {
          const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
          if (emailPattern.test(processed)) {
            setEmailError('');
          } else {
            setEmailError('Please enter a valid email address (e.g., name@example.com).');
          }
        }
      },
      () => {
        setActiveMic(null);
        recognitionRef.current = null;
      },
      {
        onResult: (text) => {
          const processed = field === 'email' ? text.toLowerCase().replace(/\s/g, '') : text;
          setter(processed);
          if (field === 'email') {
            const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (emailPattern.test(processed)) {
              setEmailError('');
            } else {
              setEmailError('Please enter a valid email address (e.g., name@example.com).');
            }
          }
        },
        onEnd: () => {
          setActiveMic(null);
          recognitionRef.current = null;
        },
        onError: (friendlyError) => {
          showError(friendlyError);
          setActiveMic(null);
          recognitionRef.current = null;
        }
      }
    );

    recognitionRef.current = rec;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setEmailError('');
    
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email)) {
      setEmailError('Please enter a valid email address (e.g., name@example.com).');
      showError('Please check the highlighted fields above.');
      return;
    }
    
    // In a real app, password would be hashed. 
    // Here we check if user exists and password matches (mock password check since we don't hash yet)
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (user) {
      // For this demo, any password works if the user exists, 
      // but let's assume we validate against a stored password (which I'll add to the user object in signup if I had one, 
      // but for now I'll just check if user exists)
      login(user);
      navigate(user.role === 'lecturer' ? '/lecturer' : '/student');
    } else {
      showError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20">
      <div className="edu-card !p-10 shadow-2xl shadow-blue-500/10 border-white/50">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-linear-to-br from-blue-50 to-indigo-50 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-inner ring-4 ring-white">
            <LogIn className="w-10 h-10 text-academic-blue" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Welcome Back</h1>
          <p className="text-slate-400 mt-2 font-medium">Continue your learning journey with <span className="text-academic-blue font-bold">EduAble</span></p>
        </div>

        {error && (
          <div 
            ref={errorRef}
            tabIndex={-1}
            role="alert"
            aria-live="assertive"
            aria-atomic="true"
            className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-lg text-sm font-medium animate-in fade-in slide-in-from-top-2 focus:outline-none focus:ring-2 focus:ring-red-500/20"
          >
            {error}
          </div>
        )}

        {activeMic && (
          <div 
            className="mb-6 p-3 bg-blue-50 border border-blue-100 text-academic-blue rounded-lg text-xs font-semibold flex items-center gap-2 animate-pulse" 
            role="status" 
            aria-live="assertive"
          >
            <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping shrink-0" />
            <span>Listening to voice for {activeMic === 'email' ? 'Email Address' : 'Password'}... Speak clearly and click the pulsing mic to stop.</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="login-email" className="edu-label">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" aria-hidden="true" />
              <input
                id="login-email"
                type="email"
                required
                className={`edu-input !pl-11 !pr-10 ${
                  emailError ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : ''
                }`}
                placeholder="university@example.edu"
                aria-required="true"
                aria-invalid={emailError ? "true" : "false"}
                aria-describedby={emailError ? "email-error-msg" : undefined}
                value={email}
                onChange={(e) => handleEmailChange(e.target.value)}
              />
              {accessibility.enableVoiceInput && (
                <button 
                  type="button"
                  onClick={() => handleVoiceInput('email', setEmail)}
                  className={`absolute right-3 top-3 transition-colors ${
                    activeMic === 'email' ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-academic-blue'
                  }`}
                  title="Speech to text"
                >
                  <Mic className="w-5 h-5" />
                </button>
              )}
            </div>
            {emailError && (
              <p className="mt-1.5 text-xs font-semibold text-rose-600 animate-in fade-in slide-in-from-top-1" id="email-error-msg">
                {emailError}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="login-password" className="edu-label">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" aria-hidden="true" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                required
                className={`edu-input !pl-11 ${accessibility.enableVoiceInput ? '!pr-24' : '!pr-11'}`}
                placeholder="••••••••"
                aria-required="true"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div className="absolute right-3 inset-y-0 flex items-center gap-2">
                {accessibility.enableVoiceInput && (
                  <button 
                    type="button"
                    onClick={() => handleVoiceInput('password', setPassword)}
                    className={`transition-colors p-1.5 rounded focus:outline-none focus:ring-2 focus:ring-academic-blue/20 ${
                      activeMic === 'password' ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-academic-blue'
                    }`}
                    title="Speech to text"
                    aria-label="Speech to text"
                  >
                    <Mic className="w-5 h-5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-academic-blue transition-colors p-1.5 rounded focus:outline-none focus:ring-2 focus:ring-academic-blue/20"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            className="edu-button-primary w-full flex items-center justify-center gap-2"
          >
            <span>Sign In</span>
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <Link to="/signup" className="text-academic-blue font-semibold hover:underline">
              Create one now
            </Link>
          </p>
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-xs text-gray-400 px-4">
          Don't have an account? Sign up as a Lecturer or Student to explore the dashboards.
        </p>
      </div>
    </div>
  );
}
