/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, GraduationCap, Briefcase, Mic, Eye, EyeOff } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { UserRole } from '../types';
import { startVoiceRecognition, isVoiceRecognitionSupported } from '../services/voiceService';

export function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [error, setError] = useState('');
  const errorRef = React.useRef<HTMLDivElement>(null);
  const [activeMic, setActiveMic] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const { users, registerUser, login, accessibility } = useAppContext();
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
        let processed = text;
        if (field === 'email') {
          processed = text.toLowerCase().replace(/\s/g, '');
          const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
          if (emailPattern.test(processed)) {
            setEmailError('');
          } else {
            setEmailError('Please enter a valid email address (e.g., name@example.com).');
          }
        }
        if (field === 'password' || field === 'name') processed = text;
        setter(processed);
      },
      () => {
        setActiveMic(null);
        recognitionRef.current = null;
      },
      {
        onResult: (text) => {
          let processed = text;
          if (field === 'email') {
            processed = text.toLowerCase().replace(/\s/g, '');
            const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (emailPattern.test(processed)) {
              setEmailError('');
            } else {
              setEmailError('Please enter a valid email address (e.g., name@example.com).');
            }
          }
          if (field === 'password' || field === 'name') processed = text;
          setter(processed);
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

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setEmailError('');

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email)) {
      setEmailError('Please enter a valid email address (e.g., name@example.com).');
      showError('Please check the highlighted fields above.');
      return;
    }

    // Basic validation
    if (password.length < 6) {
      showError('Password must be at least 6 characters long.');
      return;
    }

    // Email duplication check
    const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      showError('This email is already registered.');
      return;
    }
    
    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email: email.toLowerCase(),
      role,
      createdAt: new Date().toISOString()
    };
    
    registerUser(newUser);
    login(newUser);
    navigate(role === 'lecturer' ? '/lecturer' : '/student');
  };

  return (
    <div className="max-w-md mx-auto mt-12 mb-20">
      <div className="edu-card !p-10 shadow-2xl shadow-blue-500/10 border-white/50">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-linear-to-br from-indigo-50 to-purple-50 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-inner ring-4 ring-white">
            <UserPlus className="w-10 h-10 text-academic-indigo" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Join EduAble</h1>
          <p className="text-slate-400 mt-2 font-medium">Create your academic profile today</p>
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
            className="mb-6 p-3 bg-indigo-50 border border-indigo-100 text-academic-indigo rounded-lg text-xs font-semibold flex items-center gap-2 animate-pulse" 
            role="status" 
            aria-live="assertive"
          >
            <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping shrink-0" />
            <span>Listening to voice for {activeMic === 'name' ? 'Full Name' : activeMic === 'email' ? 'Email Address' : 'Password'}... Speak clearly and click the pulsing mic to stop.</span>
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label htmlFor="signup-name" className="edu-label">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" aria-hidden="true" />
              <input
                id="signup-name"
                type="text"
                required
                className="edu-input !pl-11 !pr-10"
                placeholder="John Doe"
                aria-required="true"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {accessibility.enableVoiceInput && (
                <button 
                  type="button"
                  onClick={() => handleVoiceInput('name', setName)}
                  className={`absolute right-3 top-3 transition-colors ${
                    activeMic === 'name' ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-academic-blue'
                  }`}
                  title="Speech to text"
                >
                  <Mic className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="signup-email" className="edu-label">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" aria-hidden="true" />
              <input
                id="signup-email"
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
            <label htmlFor="signup-password" className="edu-label">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" aria-hidden="true" />
              <input
                id="signup-password"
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

          <div role="group" aria-labelledby="role-label">
            <span id="role-label" className="edu-label">Your Academic Path</span>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setRole('student')}
                aria-pressed={role === 'student'}
                className={`flex flex-col items-center justify-center gap-3 p-5 rounded-2xl border-2 transition-all focus:ring-4 focus:ring-blue-100 group ${
                  role === 'student'
                    ? 'border-academic-blue bg-blue-50/50 text-academic-blue shadow-lg shadow-blue-500/10'
                    : 'border-slate-100 hover:border-slate-200 text-slate-400 bg-slate-50/50'
                }`}
              >
                <div className={`p-3 rounded-xl transition-colors ${role === 'student' ? 'bg-academic-blue text-white' : 'bg-white text-slate-300 group-hover:text-slate-400'}`}>
                  <GraduationCap className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="font-extrabold text-sm tracking-tight">Student</span>
              </button>
              <button
                type="button"
                onClick={() => setRole('lecturer')}
                aria-pressed={role === 'lecturer'}
                className={`flex flex-col items-center justify-center gap-3 p-5 rounded-2xl border-2 transition-all focus:ring-4 focus:ring-indigo-100 group ${
                  role === 'lecturer'
                    ? 'border-academic-indigo bg-indigo-50/50 text-academic-indigo shadow-lg shadow-indigo-500/10'
                    : 'border-slate-100 hover:border-slate-200 text-slate-400 bg-slate-50/50'
                }`}
              >
                <div className={`p-3 rounded-xl transition-colors ${role === 'lecturer' ? 'bg-academic-indigo text-white' : 'bg-white text-slate-300 group-hover:text-slate-400'}`}>
                  <Briefcase className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="font-extrabold text-sm tracking-tight">Lecturer</span>
              </button>
            </div>
          </div>

          <button type="submit" className="edu-button-primary w-full mt-2">
            Create Account
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="text-academic-blue font-semibold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
