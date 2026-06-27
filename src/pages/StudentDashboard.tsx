/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { GraduationCap, Book, Search, Filter, BookOpen, CheckCircle, ChevronRight, User, Video, FileText, AlignLeft, X, ExternalLink, Volume2, Square, Mic, Activity, Layers, Target, Eye, ClipboardList, Calendar, Send, Clock, AlertCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Course, Assignment, Submission } from '../types';
import { speakContent, stopSpeech, startVoiceRecognition, isVoiceRecognitionSupported } from '../services/voiceService';
import { ReadAloudControls } from '../components/ReadAloudControls';

export function StudentDashboard() {
  const { currentUser, courses, assignments, submissions, enrollInCourse, accessibility, analytics, trackInteraction, submitAssignment } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'discover' | 'enrolled' | 'assignments'>('discover');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [isListeningSearch, setIsListeningSearch] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const handleVoiceCommand = (e: any) => {
      const { command } = e.detail;
      if (command.includes('course') || command.includes('modules')) {
        setActiveTab('enrolled');
        setSelectedCourse(null);
        setSelectedAssignment(null);
      } else if (command.includes('assignment')) {
        setActiveTab('assignments');
        setSelectedCourse(null);
        setSelectedAssignment(null);
      } else if (command.includes('discover') || command.includes('explore')) {
        setActiveTab('discover');
        setSelectedCourse(null);
        setSelectedAssignment(null);
      }
    };

    window.addEventListener('edu-voice-command', handleVoiceCommand);
    return () => {
      window.removeEventListener('edu-voice-command', handleVoiceCommand);
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const enrolledCourses = courses.filter(c => c.students.includes(currentUser?.id || ''));
  const myAssignments = assignments.filter(a => enrolledCourses.some(c => c.id === a.courseId));
  
  const getSubmissions = (assignmentId: string) => {
    return submissions.find(s => s.assignmentId === assignmentId && s.studentId === currentUser?.id);
  };

  const availableCourses = courses.filter(c => 
    !c.students.includes(currentUser?.id || '') &&
    (c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
     c.courseCode.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleEnroll = (courseId: string) => {
    if (!currentUser) return;
    enrollInCourse(courseId, currentUser.id);
  };

  const handleVoiceSearch = () => {
    setVoiceError(null);
    if (isListeningSearch) {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      setIsListeningSearch(false);
      return;
    }

    if (!isVoiceRecognitionSupported()) {
      setVoiceError('Speech recognition is not supported in this browser. Please use Google Chrome, Microsoft Edge, or Safari.');
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.abort();
    }

    setIsListeningSearch(true);
    const rec = startVoiceRecognition(
      (text) => setSearchTerm(text),
      () => {
        setIsListeningSearch(false);
        recognitionRef.current = null;
      },
      {
        onResult: (text) => setSearchTerm(text),
        onEnd: () => {
          setIsListeningSearch(false);
          recognitionRef.current = null;
        },
        onError: (err) => {
          setVoiceError(err);
          setIsListeningSearch(false);
          recognitionRef.current = null;
        }
      }
    );
    recognitionRef.current = rec;
  };

  return (
    <div className="space-y-12">
      {voiceError && (
        <div className="p-4 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl text-xs font-semibold flex items-center justify-between" role="alert">
          <span>{voiceError}</span>
          <button onClick={() => setVoiceError(null)} className="text-rose-500 hover:text-rose-700 text-xs font-bold font-mono">Dismiss</button>
        </div>
      )}
      {isListeningSearch && (
        <div className="p-3 bg-blue-50 border border-blue-100 text-academic-blue text-xs font-semibold rounded-xl flex items-center gap-2 animate-pulse" role="status" aria-live="polite">
          <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping shrink-0" />
          <span>Speech Search Active... Speak clearly, and click the pulsing microphone again to search or stop.</span>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">Student Dashboard</h1>
          <p className="text-slate-400 mt-2 font-medium">Ready for today's learning journey, <span className="text-academic-blue font-bold">{currentUser?.name}</span>?</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <label htmlFor="course-search" className="sr-only">Search courses</label>
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" aria-hidden="true" />
            <input 
              id="course-search"
              type="text" 
              placeholder="Search your courses..." 
              className="edu-input !pl-11 !pr-11 !py-3 shadow-soft border-slate-100"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
            {accessibility.enableVoiceInput && (
              <button 
                onClick={handleVoiceSearch}
                className={`absolute right-3 top-2.5 transition-colors ${
                  isListeningSearch ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-academic-blue'
                }`}
                aria-label="Search with voice"
              >
                <Mic className="w-4 h-4" />
              </button>
            )}
          </div>
          <button 
            className="p-2 border border-gray-200 rounded-lg hover:bg-white transition-colors focus:ring-2 focus:ring-academic-blue/20"
            aria-label="Filter results"
          >
            <Filter className="w-5 h-5 text-gray-500" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-10" role="tablist" aria-label="Course categories">
        <button 
          onClick={() => setActiveTab('discover')}
          role="tab"
          aria-selected={activeTab === 'discover'}
          aria-controls="discover-panel"
          id="discover-tab"
          className={`pb-5 text-sm font-extrabold transition-all relative focus:outline-none tracking-tight ${
            activeTab === 'discover' ? 'text-academic-blue' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          Discover
          {activeTab === 'discover' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-academic-blue rounded-t-full shadow-[0_-4px_10px_rgba(37,99,235,0.2)]" />}
        </button>
        <button 
          onClick={() => setActiveTab('enrolled')}
          role="tab"
          aria-selected={activeTab === 'enrolled'}
          aria-controls="enrolled-panel"
          id="enrolled-tab"
          className={`pb-5 text-sm font-extrabold transition-all relative focus:outline-none tracking-tight ${
            activeTab === 'enrolled' ? 'text-academic-blue' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          Enrolled Courses ({enrolledCourses.length})
          {activeTab === 'enrolled' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-academic-blue rounded-t-full shadow-[0_-4px_10px_rgba(37,99,235,0.2)]" />}
        </button>
        <button 
          onClick={() => setActiveTab('assignments')}
          role="tab"
          aria-selected={activeTab === 'assignments'}
          aria-controls="assignments-panel"
          id="assignments-tab"
          className={`pb-5 text-sm font-extrabold transition-all relative focus:outline-none tracking-tight ${
            activeTab === 'assignments' ? 'text-academic-blue' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          Work ({myAssignments.length})
          {activeTab === 'assignments' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-academic-blue rounded-t-full shadow-[0_-4px_10px_rgba(37,99,235,0.2)]" />}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-3">
          <AnimatePresence mode="wait">
            {activeTab === 'discover' ? (
              <motion.div 
                key="discover"
                id="discover-panel"
                role="tabpanel"
                aria-labelledby="discover-tab"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              >
                {availableCourses.length === 0 ? (
                  <div className="col-span-full py-20 text-center">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-100">
                      <BookOpen className="w-8 h-8 text-gray-300" aria-hidden="true" />
                    </div>
                    <p className="text-gray-500 font-medium italic">
                      {searchTerm ? 'No results matching your search.' : 'There are no courses available for enrollment right now.'}
                    </p>
                  </div>
                ) : (
                  availableCourses.map(course => (
                    <article key={course.id} className="edu-card flex flex-col group border-slate-200/50 hover:bg-linear-to-b hover:from-white hover:to-blue-50/20 translate-y-0 active:scale-[0.98] min-w-0 w-full overflow-hidden">
                        <div className="flex justify-between items-start mb-4 gap-3">
                          <div className="flex items-center gap-2 flex-wrap min-w-0">
                            <span className="text-[10px] font-extrabold tracking-widest uppercase text-academic-blue bg-blue-50/80 ring-1 ring-blue-100 px-3 py-1 rounded-full break-all" aria-label={`Course Code: ${course.courseCode}`}>
                              {course.courseCode}
                            </span>
                            {course.isEdited && (
                              <span className="text-[10px] font-extrabold text-amber-600 uppercase tracking-widest bg-amber-50 ring-1 ring-amber-100 px-2 py-0.5 rounded-full shrink-0">
                                Edited
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded-lg shrink-0" aria-label={`Academic Level: ${course.level}`}>{course.level}</span>
                        </div>
                        <h3 className="text-xl font-extrabold text-slate-800 mb-2 group-hover:text-academic-blue transition-colors tracking-tight break-words [word-break:break-word]">{course.title}</h3>
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-6 min-w-0 flex-wrap">
                          <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] text-slate-600 font-extrabold shrink-0">
                            {course.lecturerName.charAt(0)}
                          </div>
                          <span className="break-words [word-break:break-word]">Prof. {course.lecturerName}</span>
                        </div>
                        <p className="text-sm text-slate-500 flex-1 line-clamp-3 mb-8 leading-relaxed break-words [word-break:break-word]">{course.description}</p>
                        
                        <button 
                          onClick={() => handleEnroll(course.id)}
                          className="edu-button-primary w-full flex items-center justify-center gap-2 group/btn shrink-0"
                          aria-label={`Enroll in ${course.title}`}
                        >
                          <span>Enroll Now</span>
                          <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform shrink-0" aria-hidden="true" />
                        </button>
                      </article>
                    ))
                )}
              </motion.div>
            ) : activeTab === 'enrolled' ? (
              <motion.div 
                key="enrolled"
                id="enrolled-panel"
                role="tabpanel"
                aria-labelledby="enrolled-tab"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              >
                {enrolledCourses.length === 0 ? (
                  <div className="col-span-full py-20 text-center">
                    <p className="text-slate-400 italic font-medium">You haven't enrolled in any courses yet.</p>
                  </div>
                ) : (
                  enrolledCourses.map(course => (
                    <article key={course.id} className="edu-card bg-white border-green-100 flex flex-col group hover:shadow-green-500/10 min-w-0 w-full overflow-hidden">
                      <div className="flex justify-between items-start mb-4 gap-3">
                        <div className="flex items-center gap-2 flex-wrap min-w-0">
                          <span className="text-[10px] font-black tracking-widest uppercase text-green-600 bg-green-50 ring-1 ring-green-100 px-3 py-1 rounded-full break-all" aria-label={`Course Code: ${course.courseCode}`}>
                            {course.courseCode}
                          </span>
                          {course.isEdited && (
                            <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest bg-amber-50 ring-1 ring-amber-100 px-2 py-0.5 rounded-full shrink-0">
                              Edited
                            </span>
                          )}
                        </div>
                        <div className="bg-green-500 p-1 rounded-lg shrink-0">
                          <CheckCircle className="w-4 h-4 text-white" aria-label="Already Enrolled" />
                        </div>
                      </div>
                      <h3 className="text-xl font-extrabold text-slate-800 mb-2 group-hover:text-green-600 transition-colors tracking-tight break-words [word-break:break-word]">{course.title}</h3>
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-6 min-w-0 flex-wrap">
                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] text-slate-600 font-extrabold shrink-0">
                          {course.lecturerName.charAt(0)}
                        </div>
                        <span className="break-words [word-break:break-word]">Prof. {course.lecturerName}</span>
                      </div>
                      <p className="text-sm text-slate-500 flex-1 line-clamp-3 mb-8 leading-relaxed break-words [word-break:break-word]">{course.description}</p>
                      
                      <button 
                        onClick={() => {
                          trackInteraction(course.id);
                          setSelectedCourse(course);
                        }}
                        className="w-full py-3 rounded-xl border-2 border-academic-blue text-academic-blue font-black text-sm hover:bg-academic-blue hover:text-white transition-all flex items-center justify-center gap-2 active:scale-95 shadow-sm shrink-0"
                        aria-label={`Access materials for ${course.title}`}
                      >
                        <Book className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Enter Classroom</span>
                      </button>
                    </article>
                  ))
                )}
              </motion.div>
            ) : (
              <motion.div 
                key="assignments"
                id="assignments-panel"
                role="tabpanel"
                aria-labelledby="assignments-tab"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-4"
              >
                {myAssignments.length === 0 ? (
                  <div className="py-20 text-center">
                    <p className="text-gray-500 italic">No assignments for your courses yet.</p>
                  </div>
                ) : (
                  myAssignments.map(assignment => {
                    const submission = getSubmissions(assignment.id);
                    const isOverdue = new Date(assignment.dueDate) < new Date() && !submission;
                    
                    return (
                      <div key={assignment.id} className="edu-card hover:bg-slate-50/50 group border-slate-100 min-w-0 w-full overflow-hidden">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-3 mb-3 min-w-0">
                              <span className="text-[10px] font-black text-academic-blue uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full ring-1 ring-blue-100 break-all">
                                {assignment.courseName}
                              </span>
                              {submission ? (
                                <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full flex items-center gap-1.5 ring-1 ring-emerald-100 shrink-0">
                                  <CheckCircle className="w-3 h-3 shrink-0" />
                                  Completed
                                </span>
                              ) : isOverdue ? (
                                <span className="text-[10px] font-black text-rose-600 uppercase tracking-widest bg-rose-50 px-3 py-1 rounded-full flex items-center gap-1.5 ring-1 ring-rose-100 shrink-0">
                                  <AlertCircle className="w-3 h-3 shrink-0" />
                                  Overdue
                                </span>
                                ) : (
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full flex items-center gap-1.5 ring-1 ring-slate-100 shrink-0">
                                  <Clock className="w-3 h-3 shrink-0" />
                                  Active
                                </span>
                              )}
                              {assignment.isEdited && (
                                <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full ring-1 ring-amber-100 shrink-0">
                                  Edited
                                </span>
                              )}
                            </div>
                            <h3 className="text-xl font-extrabold text-slate-800 tracking-tight break-words [word-break:break-word]">{assignment.title}</h3>
                            <p className="text-sm text-slate-500 mt-3 line-clamp-2 leading-relaxed font-medium break-words [word-break:break-word]">{assignment.description}</p>
                          </div>
                          {!submission && (
                            <button 
                              onClick={() => setSelectedAssignment(assignment)}
                              className="edu-button-primary !py-3 !px-8 text-sm font-black whitespace-normal md:whitespace-nowrap shadow-lg shadow-blue-500/20 active:scale-95 shrink-0 self-stretch md:self-auto text-center"
                            >
                              Submit Assignment
                            </button>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest mt-6 pt-6 border-t border-slate-100 w-full overflow-hidden">
                          <div className="flex flex-wrap items-center gap-4 min-w-0">
                            <div className="flex items-center gap-2 min-w-0">
                              <Calendar className="w-4 h-4 text-slate-300 shrink-0" />
                              <span className="truncate">Deadline: {new Date(assignment.dueDate).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                            </div>
                            {assignment.isEdited && assignment.lastEdited && (
                              <div className="flex items-center gap-2 text-amber-600 min-w-0">
                                <Clock className="w-4 h-4 shrink-0" />
                                <span className="truncate">Last edited: {new Date(assignment.lastEdited).toLocaleString()}</span>
                              </div>
                            )}
                          </div>
                          {submission && <span className="text-emerald-500 shrink-0">Submitted on {new Date(submission.submittedAt).toLocaleDateString()}</span>}
                        </div>
                      </div>
                    );
                  })
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-6">
          <div className="edu-card">
            <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-academic-blue" />
              <span>Active Accessibility</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {Object.entries(accessibility)
                .filter(([_, value]) => value === true)
                .map(([key]) => {
                  const labels: Record<string, { label: string, icon: React.ReactNode }> = {
                    largeText: { label: 'Large Text', icon: <Target className="w-3 h-3" /> },
                    highContrast: { label: 'High Contrast', icon: <Eye className="w-3 h-3" /> },
                    simplifiedUI: { label: 'Simplified', icon: <Layers className="w-3 h-3" /> },
                    largeTargets: { label: 'Large Targets', icon: <Target className="w-3 h-3" /> },
                    enableTTS: { label: 'Reader', icon: <Volume2 className="w-3 h-3" /> },
                    enableVoiceInput: { label: 'Voice Input', icon: <Mic className="w-3 h-3" /> },
                    enableVoiceCommands: { label: 'Commands', icon: <Activity className="w-3 h-3" /> },
                  };
                  return (
                    <span key={key} className="text-[10px] font-bold px-2 py-1 bg-gray-100 text-gray-600 rounded flex items-center gap-1">
                      {labels[key]?.icon}
                      {labels[key]?.label}
                    </span>
                  );
                })}
              {Object.values(accessibility).every(v => v === false) && (
                <p className="text-xs text-gray-400 italic">No special features active.</p>
              )}
            </div>
          </div>

          <div className="edu-card bg-academic-blue/5 border-academic-blue/10">
            <h3 className="font-bold text-xs mb-2 uppercase tracking-widest text-academic-blue">Academic Tip</h3>
            <p className="text-xs text-gray-600 leading-relaxed font-medium italic">
              "Tell me and I forget, teach me and I may remember, involve me and I learn."
            </p>
            <p className="text-[10px] text-gray-400 mt-2 font-bold">— Benjamin Franklin</p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedCourse && (
          <CourseViewModal 
            course={selectedCourse} 
            onClose={() => {
              stopSpeech();
              setSelectedCourse(null);
            }} 
            enableTTS={accessibility.enableTTS}
          />
        )}
        {selectedAssignment && (
          <SubmissionModal 
            assignment={selectedAssignment}
            onClose={() => setSelectedAssignment(null)}
            onSubmit={(content, fileLink) => {
              if (!currentUser) return;
              const submission: Submission = {
                id: Math.random().toString(36).substr(2, 9),
                assignmentId: selectedAssignment.id,
                studentId: currentUser.id,
                studentName: currentUser.name,
                content,
                fileLink,
                submittedAt: new Date().toISOString()
              };
              submitAssignment(submission);
              setSelectedAssignment(null);
            }}
            accessibility={accessibility}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function SubmissionModal({ assignment, onClose, onSubmit, accessibility }: { assignment: Assignment, onClose: () => void, onSubmit: (content: string, fileLink: string) => void, accessibility: any }) {
  const [content, setContent] = useState('');
  const [fileLink, setFileLink] = useState('');
  const [activeMic, setActiveMic] = useState<string | null>(null);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const startVoiceInput = () => {
    setVoiceError(null);
    if (activeMic === 'content') {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      setActiveMic(null);
      return;
    }

    if (!isVoiceRecognitionSupported()) {
      setVoiceError('Speech recognition is not supported in this browser. Please use Google Chrome, Microsoft Edge, or Safari.');
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.abort();
    }

    setActiveMic('content');
    const rec = startVoiceRecognition(
      (text) => setContent(text),
      () => {
        setActiveMic(null);
        recognitionRef.current = null;
      },
      {
        onResult: (text) => setContent(text),
        onEnd: () => {
          setActiveMic(null);
          recognitionRef.current = null;
        },
        onError: (friendlyError) => {
          setVoiceError(friendlyError);
          setActiveMic(null);
          recognitionRef.current = null;
        }
      }
    );
    recognitionRef.current = rec;
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-edu-text/40 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden relative z-10 flex flex-col max-h-[90vh] sm:max-h-[85vh]"
      >
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-blue-50/50 shrink-0">
          <div>
            <h3 className="text-xl font-bold text-academic-blue">Submit Assignment</h3>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <p className="text-xs text-gray-500">{assignment.title} • {assignment.courseName}</p>
              {assignment.isEdited && (
                <span className="text-[10px] font-extrabold text-amber-600 uppercase tracking-widest bg-amber-50 ring-1 ring-amber-100 px-2 py-0.5 rounded-full animate-fade-in">
                  Edited
                </span>
              )}
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(content, fileLink);
          }} 
          className="flex flex-col flex-1 overflow-hidden"
        >
          <div className="p-6 space-y-4 overflow-y-auto flex-1">
            {activeMic && (
              <div className="p-3 bg-blue-50 border border-blue-100 text-academic-blue text-xs font-semibold rounded-xl flex items-center gap-2 animate-pulse" role="status" aria-live="assertive">
                <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping shrink-0" />
                <span>Voice input active. Speak clearly into your mic and click the pulsing mic icon again to stop and save.</span>
              </div>
            )}

            {voiceError && (
              <div className="p-4 bg-rose-50 border border-rose-100 text-rose-600 text-xs rounded-xl font-semibold flex items-center justify-between" role="alert">
                <span>{voiceError}</span>
                <button type="button" onClick={() => setVoiceError(null)} className="text-rose-500 hover:text-rose-700 text-xs font-bold font-mono ml-2">Dismiss</button>
              </div>
            )}

            <div className="bg-gray-50 p-4 rounded-xl mb-4 space-y-2">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400">Instructions</h4>
                {accessibility.enableTTS && (
                  <ReadAloudControls text={assignment.description} label="Read Instructions" />
                )}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed font-medium">{assignment.description}</p>
              {assignment.isEdited && assignment.lastEdited && (
                <div className="text-[10px] text-amber-600 font-bold uppercase tracking-widest mt-2 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Last edited: {new Date(assignment.lastEdited).toLocaleString()}</span>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="sub-content" className="edu-label">Your Response</label>
              <div className="relative">
                <textarea 
                  id="sub-content"
                  required 
                  rows={6}
                  placeholder="Type your answer or response here..." 
                  className="edu-input resize-none !pr-10"
                  value={content}
                  onChange={e => setContent(e.target.value)}
                />
                {accessibility.enableVoiceInput && (
                  <button 
                    type="button"
                    onClick={startVoiceInput}
                    className={`absolute right-3 top-2.5 transition-colors ${
                      activeMic === 'content' ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-academic-blue'
                    }`}
                    title="Voice typing"
                  >
                    <Mic className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="sub-file" className="edu-label">Attachment Link (Optional)</label>
              <div className="relative">
                <input 
                  id="sub-file"
                  type="url" 
                  placeholder="Link to your Google Drive, Dropbox, or Github repo" 
                  className="edu-input !pl-10"
                  value={fileLink}
                  onChange={e => setFileLink(e.target.value)}
                />
                <ExternalLink className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              </div>
            </div>
          </div>

          <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3 shrink-0">
            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="flex-1 edu-button-primary flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Submit Assignment
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

function renderMarkdownContent(text: string, accessibility?: any) {
  const lines = text.split('\n');
  const largeText = accessibility?.largeText;
  const highContrast = accessibility?.highContrast;

  const heading1Class = `font-extrabold ${highContrast ? "text-black" : "text-gray-900"} ${largeText ? "text-2xl mt-8 mb-4" : "text-xl mt-6 mb-3"}`;
  const heading2Class = `font-bold ${highContrast ? "text-black" : "text-gray-800"} ${largeText ? "text-xl mt-6 mb-3" : "text-lg mt-5 mb-2"}`;
  const heading3Class = `font-bold ${highContrast ? "text-black" : "text-academic-blue"} ${largeText ? "text-lg mt-5 mb-2" : "text-base mt-4 mb-2"}`;
  const paragraphClass = `${highContrast ? "text-black font-semibold" : "text-gray-600"} ${largeText ? "text-lg leading-relaxed mb-4" : "text-sm leading-relaxed mb-3"}`;
  const listItemClass = `ml-6 list-disc ${highContrast ? "text-black font-semibold" : "text-gray-600"} ${largeText ? "text-lg mb-3" : "text-sm mb-2"}`;
  const orderedItemClass = `ml-6 list-decimal ${highContrast ? "text-black font-semibold" : "text-gray-600"} ${largeText ? "text-lg mb-3" : "text-sm mb-2"}`;
  const codeBlockClass = `p-4 rounded-lg font-mono text-xs overflow-x-auto my-3 ${highContrast ? "bg-black text-white border-2 border-black" : "bg-gray-50 text-gray-800 border border-gray-100"}`;

  let inCodeBlock = false;
  let codeLines: string[] = [];

  const elements: React.ReactNode[] = [];

  lines.forEach((line, index) => {
    const trimmed = line.trim();

    if (trimmed.startsWith('```')) {
      if (inCodeBlock) {
        // End code block
        elements.push(
          <pre key={`code-${index}`} className={codeBlockClass}>
            <code>{codeLines.join('\n')}</code>
          </pre>
        );
        codeLines = [];
        inCodeBlock = false;
      } else {
        // Start code block
        inCodeBlock = true;
      }
      return;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      return;
    }

    if (trimmed.startsWith('###')) {
      elements.push(
        <h4 key={index} className={heading3Class}>
          {trimmed.replace(/^###\s*/, '')}
        </h4>
      );
    } else if (trimmed.startsWith('##')) {
      elements.push(
        <h3 key={index} className={heading2Class}>
          {trimmed.replace(/^##\s*/, '')}
        </h3>
      );
    } else if (trimmed.startsWith('#')) {
      elements.push(
        <h2 key={index} className={heading1Class}>
          {trimmed.replace(/^#\s*/, '')}
        </h2>
      );
    } else if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
      elements.push(
        <li key={index} className={listItemClass}>
          {trimmed.replace(/^[-*]\s*/, '')}
        </li>
      );
    } else if (/^\d+\.\s/.test(trimmed)) {
      elements.push(
        <li key={index} className={orderedItemClass}>
          {trimmed.replace(/^\d+\.\s*/, '')}
        </li>
      );
    } else if (trimmed === '') {
      elements.push(<div key={index} className="h-2" />);
    } else {
      elements.push(
        <p key={index} className={paragraphClass}>
          {trimmed}
        </p>
      );
    }
  });

  return elements;
}

function CourseViewModal({ course, onClose, enableTTS }: { course: Course, onClose: () => void, enableTTS?: boolean }) {
  const { accessibility } = useAppContext();
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedSection, setSelectedSection] = useState<any>(null);

  const handleReadContent = () => {
    const textToRead = `
      Course ${course.courseCode}: ${course.title}. 
      Taught by Professor ${course.lecturerName}. 
      Overview: ${course.description}. 
      ${course.transcript ? `Lecture Transcript follows: ${course.transcript}` : 'No transcript available.'}
    `;
    setIsPlaying(true);
    speakContent(textToRead);
    
    // Listen for end of speech
    try {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        const checkEnd = setInterval(() => {
          try {
            if (!window.speechSynthesis.speaking) {
              setIsPlaying(false);
              clearInterval(checkEnd);
            }
          } catch (e) {
            setIsPlaying(false);
            clearInterval(checkEnd);
          }
        }, 500);
      }
    } catch (e) {
      setIsPlaying(false);
    }
  };

  const handleStopSpeech = () => {
    stopSpeech();
    setIsPlaying(false);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-edu-text/40 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden relative z-10 flex flex-col"
      >
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-blue-50/50">
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-[10px] font-bold tracking-widest uppercase text-academic-blue bg-blue-400/10 px-2 py-0.5 rounded">
                {course.courseCode}
              </span>
              <span className="text-xs text-gray-500 font-medium">{course.level}</span>
              {course.isEdited && (
                <span className="text-[10px] font-extrabold tracking-widest uppercase text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100 animate-fade-in">
                  Edited
                </span>
              )}
            </div>
            <h3 className="text-xl font-bold text-academic-blue">{course.title}</h3>
          </div>
          <div className="flex items-center gap-3">
            {enableTTS && (
              <div className="flex gap-2">
                {!isPlaying ? (
                  <button 
                    onClick={handleReadContent}
                    className="flex items-center gap-2 bg-academic-blue text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-600 transition-colors shadow-sm"
                    aria-label="Read course content aloud"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Read Aloud</span>
                  </button>
                ) : (
                  <button 
                    onClick={handleStopSpeech}
                    className="flex items-center gap-2 bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-red-600 transition-colors shadow-sm"
                    aria-label="Stop reading content"
                  >
                    <Square className="w-4 h-4" />
                    <span>Stop Reading</span>
                  </button>
                )}
              </div>
            )}
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Header Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <h4 className="font-bold text-gray-700 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-academic-blue" />
                  <span>Course Overview</span>
                </h4>
                {enableTTS && (
                  <ReadAloudControls text={course.description} label="Read Description" />
                )}
              </div>
              <p className="text-gray-600 leading-relaxed text-sm">{course.description}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl space-y-3">
              <h5 className="font-bold text-xs uppercase tracking-wider text-gray-400">Instructor</h5>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-academic-blue flex items-center justify-center text-white font-bold">
                  {course.lecturerName.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-sm text-gray-800">Prof. {course.lecturerName}</p>
                  <p className="text-[10px] text-gray-500 uppercase font-medium">Verified Lecturer</p>
                </div>
              </div>
              {course.isEdited && course.lastEdited && (
                <div className="mt-2 pt-2 border-t border-gray-200/60 text-[10px] text-amber-600 font-semibold flex items-center gap-1.5 uppercase tracking-wider">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>Last edited: {new Date(course.lastEdited).toLocaleString()}</span>
                </div>
              )}
            </div>
          </div>

          {/* Learning Materials */}
          <div className="space-y-6">
            <h4 className="font-bold text-gray-800 text-lg border-b border-gray-100 pb-2">Learning Resources</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Video Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 font-bold text-gray-700">
                  <Video className="w-5 h-5 text-red-500" />
                  <span>Lecture Video</span>
                </div>
                {course.videoLink ? (
                  <div className="aspect-video bg-gray-900 rounded-xl flex flex-col items-center justify-center text-center p-4 border border-gray-800">
                    <Video className="w-12 h-12 text-gray-700 mb-3" />
                    <p className="text-gray-400 text-sm mb-4">A video resource is available for this course.</p>
                    <a 
                      href={course.videoLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="edu-button-primary !py-2 !px-4 text-xs flex items-center gap-2"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Watch Video</span>
                    </a>
                  </div>
                ) : (
                  <div className="aspect-video bg-gray-50 rounded-xl border border-dashed border-gray-200 flex items-center justify-center italic text-gray-400 text-sm p-4">
                    No video lecture uploaded yet.
                  </div>
                )}
              </div>

              {/* Shared Materials & Lecture Notes */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 font-bold text-gray-700">
                  <FileText className="w-5 h-5 text-academic-blue" />
                  <span>Lecture Notes & Materials</span>
                </div>
                <div className="space-y-2">
                  {course.lectureNotes && course.lectureNotes.length > 0 ? (
                    <div className="space-y-2.5">
                      {course.lectureNotes.map((section, idx) => (
                        <button 
                          key={idx}
                          onClick={() => setSelectedSection(section)}
                          className="w-full flex items-center justify-between p-3 bg-white border border-gray-200 rounded-xl hover:border-academic-blue/30 hover:bg-blue-50/20 transition-all text-left group shadow-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-100"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-blue-50 text-academic-blue rounded-lg group-hover:bg-academic-blue group-hover:text-white transition-colors">
                              <BookOpen className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-[9px] font-extrabold text-academic-blue/80 uppercase tracking-widest">Chapter {idx + 1}</p>
                              <span className="text-xs font-bold text-gray-700 line-clamp-1">{section.title}</span>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-academic-blue group-hover:translate-x-0.5 transition-all" />
                        </button>
                      ))}
                    </div>
                  ) : course.pdfMaterials && course.pdfMaterials.length > 0 ? (
                    course.pdfMaterials.map((link, idx) => (
                      <a 
                        key={idx}
                        href={link}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-lg hover:border-academic-blue/30 hover:bg-blue-50/30 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-red-50 text-red-500 rounded">
                            <FileText className="w-4 h-4" />
                          </div>
                          <span className="text-sm font-medium text-gray-700">Course Resource {idx + 1}</span>
                        </div>
                        <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-academic-blue transition-colors" />
                      </a>
                    ))
                  ) : (
                    <div className="p-10 bg-gray-50 rounded-xl border border-dashed border-gray-200 flex items-center justify-center italic text-gray-400 text-sm text-center">
                      No additional reading materials provided yet.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Transcript Section */}
            <div className="space-y-4">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <div className="flex items-center gap-2 font-bold text-gray-700">
                  <AlignLeft className="w-5 h-5 text-academic-blue" />
                  <span>Lecture Transcript</span>
                </div>
                {course.transcript && enableTTS && (
                  <ReadAloudControls text={course.transcript} label="Read Transcript" />
                )}
              </div>
              <div className="bg-blue-50/30 border border-blue-100/50 rounded-xl p-6">
                {course.transcript ? (
                  <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed font-medium">
                    {course.transcript.split('\n').map((para, i) => (
                      <p key={i} className="mb-4 last:mb-0">{para}</p>
                    ))}
                  </div>
                ) : (
                  <p className="italic text-gray-400 text-sm text-center py-6">
                    A transcript is not yet available for this lecture. Check back soon for improved accessibility.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-center">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
            EduAble Inclusive Learning System — Supporting Every Learner
          </p>
        </div>
      </motion.div>

      {/* In-App Lecture Notes Reader Overlay */}
      <AnimatePresence>
        {selectedSection && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className={`rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col border border-gray-100 ${
                accessibility?.highContrast ? "bg-white text-black border-4 border-black" : "bg-white text-gray-800"
              }`}
            >
              <div className={`p-5 border-b border-gray-100 flex justify-between items-center ${
                accessibility?.highContrast ? "bg-black text-white" : "bg-blue-50/50"
              }`}>
                <div className="max-w-[75%]">
                  <p className={`text-[10px] font-bold tracking-widest uppercase ${
                    accessibility?.highContrast ? "text-yellow-400" : "text-academic-blue"
                  }`}>
                    Interactive Lecture Notes
                  </p>
                  <h4 className="text-base font-extrabold leading-tight mt-0.5 truncate">{selectedSection.title}</h4>
                </div>
                <div className="flex items-center gap-2">
                  {enableTTS && (
                    <ReadAloudControls text={`${selectedSection.title}. ${selectedSection.content}`} label="Listen to Note" />
                  )}
                  <button 
                    onClick={() => setSelectedSection(null)} 
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-4">
                <div className="prose max-w-none">
                  {renderMarkdownContent(selectedSection.content, accessibility)}
                </div>
              </div>
              
              <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                <span>Course: {course.courseCode}</span>
                <span>EduAble Reader</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
