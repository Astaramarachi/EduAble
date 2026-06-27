/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Briefcase, Users, BookOpen, PlusCircle, Trash2, X, Clock, GraduationCap, Video, FileText, AlignLeft, Mic, BarChart, ClipboardList, Calendar, CheckSquare, Eye, Edit } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Course, Assignment, Submission } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { startVoiceRecognition, isVoiceRecognitionSupported } from '../services/voiceService';
import { ReadAloudControls } from '../components/ReadAloudControls';

export function LecturerDashboard() {
  const { currentUser, courses, assignments, submissions, addCourse, updateCourse, deleteCourse, addAssignment, updateAssignment, deleteAssignment, accessibility, analytics } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAssignmentModalOpen, setIsAssignmentModalOpen] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [editingAssignmentId, setEditingAssignmentId] = useState<string | null>(null);
  const [selectedAssignmentForReview, setSelectedAssignmentForReview] = useState<Assignment | null>(null);
  const [activeTab, setActiveTab] = useState<'modules' | 'assignments'>('modules');
  const [activeMic, setActiveMic] = useState<string | null>(null);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const handleVoiceCommand = (e: any) => {
      const { command } = e.detail;
      if (command.includes('course') || command.includes('modules')) {
        setActiveTab('modules');
      } else if (command.includes('assignment')) {
        setActiveTab('assignments');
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

  React.useEffect(() => {
    if (isModalOpen || isAssignmentModalOpen || selectedAssignmentForReview) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isModalOpen, isAssignmentModalOpen, selectedAssignmentForReview]);
  
  // Course Form state
  const [title, setTitle] = useState('');
  const [courseCode, setCourseCode] = useState('');
  const [description, setDescription] = useState('');
  const [level, setLevel] = useState('100 Level');
  const [videoLink, setVideoLink] = useState('');
  const [pdfLink, setPdfLink] = useState('');
  const [transcript, setTranscript] = useState('');

  // Assignment Form state
  const [aTitle, setATitle] = useState('');
  const [aDesc, setADesc] = useState('');
  const [aDue, setADue] = useState('');
  const [aCourseId, setACourseId] = useState('');

  const myCourses = courses.filter(c => c.instructorId === currentUser?.id);
  const myAssignments = assignments.filter(a => a.lecturerId === currentUser?.id);
  const totalEnrollments = myCourses.reduce((acc, course) => acc + course.students.length, 0);
  const totalMaterials = myCourses.reduce((acc, c) => acc + (c.videoLink ? 1 : 0) + (c.pdfMaterials?.length || 0), 0);
  const totalTranscripts = myCourses.reduce((acc, c) => acc + (c.transcript ? 1 : 0), 0);

  const startVoiceInput = (field: string, setter: (val: string) => void) => {
    setVoiceError(null);
    if (activeMic === field) {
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

    setActiveMic(field);
    const rec = startVoiceRecognition(
      (text) => setter(text),
      () => {
        setActiveMic(null);
        recognitionRef.current = null;
      },
      {
        onResult: (text) => setter(text),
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

  const openNewCourseModal = () => {
    setEditingCourseId(null);
    setTitle('');
    setCourseCode('');
    setDescription('');
    setLevel('100 Level');
    setVideoLink('');
    setPdfLink('');
    setTranscript('');
    setIsModalOpen(true);
  };

  const openEditCourseModal = (course: Course) => {
    setEditingCourseId(course.id);
    setTitle(course.title);
    setCourseCode(course.courseCode);
    setDescription(course.description);
    setLevel(course.level);
    setVideoLink(course.videoLink || '');
    setPdfLink(course.pdfMaterials?.[0] || '');
    setTranscript(course.transcript || '');
    setIsModalOpen(true);
  };

  const openNewAssignmentModal = () => {
    setEditingAssignmentId(null);
    setATitle('');
    setADesc('');
    setADue('');
    setACourseId('');
    setIsAssignmentModalOpen(true);
  };

  const openEditAssignmentModal = (assignment: Assignment) => {
    setEditingAssignmentId(assignment.id);
    setATitle(assignment.title);
    setADesc(assignment.description);
    setADue(assignment.dueDate);
    setACourseId(assignment.courseId);
    setIsAssignmentModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    if (editingCourseId) {
      updateCourse(editingCourseId, {
        title,
        courseCode: courseCode.toUpperCase(),
        description,
        level,
        videoLink: videoLink || undefined,
        pdfMaterials: pdfLink ? [pdfLink] : undefined,
        transcript: transcript || undefined,
        isEdited: true,
        lastEdited: new Date().toISOString(),
      });
    } else {
      const newCourse: Course = {
        id: Math.random().toString(36).substr(2, 9),
        title,
        courseCode: courseCode.toUpperCase(),
        description,
        level,
        instructorId: currentUser.id,
        lecturerName: currentUser.name,
        createdAt: new Date().toISOString(),
        students: [],
        videoLink: videoLink || undefined,
        pdfMaterials: pdfLink ? [pdfLink] : undefined,
        transcript: transcript || undefined,
      };
      addCourse(newCourse);
    }

    setIsModalOpen(false);
    setEditingCourseId(null);
    // Reset form
    setTitle('');
    setCourseCode('');
    setDescription('');
    setLevel('100 Level');
    setVideoLink('');
    setPdfLink('');
    setTranscript('');
  };

  const handleAssignmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const course = courses.find(c => c.id === aCourseId);
    if (!course) return;

    if (editingAssignmentId) {
      updateAssignment(editingAssignmentId, {
        courseId: aCourseId,
        courseName: course.title,
        title: aTitle,
        description: aDesc,
        dueDate: aDue,
        isEdited: true,
        lastEdited: new Date().toISOString(),
      });
    } else {
      const newAssignment: Assignment = {
        id: Math.random().toString(36).substr(2, 9),
        courseId: aCourseId,
        courseName: course.title,
        title: aTitle,
        description: aDesc,
        dueDate: aDue,
        lecturerId: currentUser.id,
        lecturerName: currentUser.name,
        createdAt: new Date().toISOString(),
      };
      addAssignment(newAssignment);
    }

    setIsAssignmentModalOpen(false);
    setEditingAssignmentId(null);
    setATitle('');
    setADesc('');
    setADue('');
    setACourseId('');
  };

  const getSubmissionsForAssignment = (assignmentId: string) => {
    return submissions.filter(s => s.assignmentId === assignmentId);
  };

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">Lecturer Console</h1>
          <p className="text-slate-400 mt-2 font-medium tracking-tight">Manage your academic syllabus and empower your <span className="text-academic-indigo font-bold">{totalEnrollments}</span> students</p>
        </div>
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <button 
            onClick={openNewAssignmentModal}
            className="edu-button-secondary flex items-center justify-center gap-2 flex-1 md:flex-none shadow-xl shadow-purple-500/10"
          >
            <ClipboardList className="w-5 h-5" />
            <span>New Assignment</span>
          </button>
          <button 
            onClick={openNewCourseModal}
            className="edu-button-primary flex items-center justify-center gap-2 flex-1 md:flex-none shadow-xl shadow-blue-500/10"
          >
            <PlusCircle className="w-5 h-5" />
            <span>New Course</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="edu-card bg-linear-to-br from-academic-blue to-academic-indigo text-white border-none shadow-xl shadow-blue-500/20 translate-y-0 active:scale-95 group">
          <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md transition-transform group-hover:rotate-12">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-1">Total Courses</h3>
          <p className="text-4xl font-black">{myCourses.length}</p>
        </div>

        <div className="edu-card shadow-xl shadow-indigo-500/5 hover:border-indigo-100 group">
          <div className="bg-indigo-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-100 transition-colors">
            <Users className="w-6 h-6 text-academic-indigo" />
          </div>
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Enrolled Students</h3>
          <p className="text-4xl font-black text-slate-800">{totalEnrollments}</p>
        </div>

        <div className="edu-card shadow-xl shadow-purple-500/5 hover:border-purple-100 group">
          <div className="bg-purple-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-100 transition-colors">
            <FileText className="w-6 h-6 text-academic-purple" />
          </div>
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Active Materials</h3>
          <p className="text-4xl font-black text-slate-800">{totalMaterials}</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center gap-4 border-b border-gray-100 mb-6">
          <button 
            onClick={() => setActiveTab('modules')}
            className={`pb-4 text-sm font-bold transition-all relative ${
              activeTab === 'modules' ? 'text-academic-blue' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            Courses ({myCourses.length})
            {activeTab === 'modules' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-academic-blue" />}
          </button>
          <button 
            onClick={() => setActiveTab('assignments')}
            className={`pb-4 text-sm font-bold transition-all relative ${
              activeTab === 'assignments' ? 'text-academic-blue' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            Assignments ({myAssignments.length})
            {activeTab === 'assignments' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-academic-blue" />}
          </button>
        </div>

        {activeTab === 'modules' ? (
          <>
            <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3 mb-8 tracking-tight">
              <div className="p-2 bg-blue-50 rounded-xl">
                <GraduationCap className="w-6 h-6 text-academic-blue" />
              </div>
              <span>Your Active Courses</span>
            </h2>
            {myCourses.length === 0 ? (
              <div className="edu-card flex flex-col items-center justify-center py-24 text-center border-dashed border-2 border-slate-200 bg-linear-to-b from-slate-50 to-white shadow-none">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mb-6 shadow-soft ring-1 ring-slate-100">
                  <BookOpen className="w-10 h-10 text-slate-300" />
                </div>
                <h3 className="text-2xl font-black text-slate-700 tracking-tight">Empty Classroom</h3>
                <p className="text-slate-400 max-w-sm mx-auto mt-2 text-sm font-medium">
                  Your curriculum is waiting for your expert touch. Start by adding your first course.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {myCourses.map(course => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    key={course.id} 
                    className="edu-card flex flex-col border-slate-100 hover:bg-linear-to-b hover:from-white hover:to-indigo-50/20 group min-w-0 w-full overflow-hidden"
                    role="article"
                  >
                    <div className="flex justify-between items-start mb-4 gap-3">
                      <div className="flex items-center gap-2 min-w-0 flex-wrap">
                        <span className="text-[10px] font-black tracking-widest uppercase text-academic-blue bg-blue-50 px-3 py-1 rounded-full ring-1 ring-blue-100 break-all" aria-label={`Course Code: ${course.courseCode}`}>
                          {course.courseCode}
                        </span>
                        {course.isEdited && (
                          <span className="text-[10px] font-bold tracking-tight text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-100 animate-fade-in shrink-0">
                            Edited
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button 
                          onClick={() => openEditCourseModal(course)}
                          className="text-slate-300 hover:text-academic-blue transition-all p-2 hover:bg-blue-50 rounded-lg"
                          aria-label={`Edit course: ${course.title}`}
                          title="Edit Course"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => deleteCourse(course.id)}
                          className="text-slate-300 hover:text-rose-500 transition-all p-2 hover:bg-rose-50 rounded-lg"
                          aria-label={`Delete course: ${course.title}`}
                          title="Delete Course"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-slate-800 mb-3 group-hover:text-academic-blue transition-colors tracking-tight break-words [word-break:break-word]">{course.title}</h3>
                    <p className="text-sm text-slate-500 flex-1 line-clamp-3 mb-3 leading-relaxed font-medium break-words [word-break:break-word]">{course.description}</p>
                    {course.isEdited && course.lastEdited && (
                      <div className="mb-3 text-[11px] font-medium text-amber-600 bg-amber-50/50 p-2 rounded-lg border border-amber-100/50 flex items-center gap-1.5 min-w-0 w-full overflow-hidden">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Last edited: {new Date(course.lastEdited).toLocaleString()}</span>
                      </div>
                    )}
                    <div className="mb-4">
                      <ReadAloudControls text={course.description} label="Read Description" />
                    </div>
                    
                    <div className="pt-6 border-t border-slate-100 flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400 gap-2 flex-wrap">
                      <div className="flex items-center gap-2 min-w-0">
                        <Users className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
                        <span className="truncate">{course.students.length} Enrolled</span>
                      </div>
                      <span className="text-academic-blue bg-blue-50 px-2 py-0.5 rounded truncate max-w-full" aria-label={`Academic Level: ${course.level}`}>{course.level}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3 mb-8 tracking-tight">
              <div className="p-2 bg-purple-50 rounded-xl">
                <ClipboardList className="w-6 h-6 text-academic-purple" />
              </div>
              <span>Assessment Hub</span>
            </h2>
            {myAssignments.length === 0 ? (
              <div className="edu-card flex flex-col items-center justify-center py-24 text-center border-dashed border-2 border-slate-200 bg-linear-to-b from-slate-50 to-white shadow-none">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mb-6 shadow-soft ring-1 ring-slate-100">
                  <ClipboardList className="w-10 h-10 text-slate-300" />
                </div>
                <h3 className="text-2xl font-black text-slate-700 tracking-tight">No Active Assignments</h3>
                <p className="text-slate-400 max-w-sm mx-auto mt-2 text-sm font-medium">
                  Set clear objectives for your students and track their growth over time.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {myAssignments.map(assignment => {
                  const subs = getSubmissionsForAssignment(assignment.id);
                  return (
                    <div key={assignment.id} className="edu-card hover:bg-slate-50/50 group border-slate-100 min-w-0 w-full overflow-hidden">
                      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-black text-academic-indigo uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full ring-1 ring-indigo-100 break-all">{assignment.courseName}</span>
                            {assignment.isEdited && (
                              <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full ring-1 ring-amber-100 animate-fade-in shrink-0">
                                Edited
                              </span>
                            )}
                          </div>
                          <h3 className="text-xl font-black text-slate-800 mt-2 tracking-tight group-hover:text-academic-indigo transition-colors break-words [word-break:break-word]">{assignment.title}</h3>
                          <p className="text-sm text-slate-500 mt-3 line-clamp-2 leading-relaxed font-medium break-words [word-break:break-word]">{assignment.description}</p>
                          <div className="mt-3">
                            <ReadAloudControls text={assignment.description} label="Read Instructions" />
                          </div>
                        </div>
                        <div className="flex gap-2 shrink-0 self-end md:self-start">
                          <button 
                            onClick={() => openEditAssignmentModal(assignment)}
                            className="p-3 text-slate-400 hover:text-amber-500 hover:bg-amber-50 rounded-xl transition-all shrink-0"
                            title="Edit Assignment"
                          >
                            <Edit className="w-6 h-6" />
                          </button>
                          <button 
                            onClick={() => setSelectedAssignmentForReview(assignment)}
                            className="p-3 text-slate-400 hover:text-academic-blue hover:bg-blue-50 rounded-xl transition-all shrink-0"
                            title="Review Submissions"
                          >
                            <Eye className="w-6 h-6" />
                          </button>
                          <button 
                            onClick={() => deleteAssignment(assignment.id)}
                            className="p-3 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all shrink-0"
                            title="Delete Assignment"
                          >
                            <Trash2 className="w-6 h-6" />
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 mt-6 pt-6 border-t border-slate-100 flex-wrap text-slate-400 gap-y-2">
                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest min-w-0">
                          <Calendar className="w-4 h-4 text-slate-300 shrink-0" />
                          <span className="truncate">Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                        </div>
                        {assignment.isEdited && assignment.lastEdited && (
                          <div className="flex items-center gap-2 text-[10px] font-black text-amber-600 uppercase tracking-widest min-w-0">
                            <Clock className="w-4 h-4 shrink-0" />
                            <span className="truncate">Last edited: {new Date(assignment.lastEdited).toLocaleString()}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2 text-[10px] font-black text-academic-indigo uppercase tracking-widest min-w-0">
                          <CheckSquare className="w-4 h-4 shrink-0" />
                          <span className="truncate">{subs.length} Submissions</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* Create Course Modal */}
      <AnimatePresence>
        {isAssignmentModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAssignmentModalOpen(false)}
              className="absolute inset-0 bg-edu-text/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden relative z-10 flex flex-col max-h-[90vh] sm:max-h-[85vh]"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-blue-50/50 shrink-0">
                <h3 className="text-xl font-bold text-academic-blue">{editingAssignmentId ? 'Edit Assignment' : 'Create Assignment'}</h3>
                <button onClick={() => setIsAssignmentModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <form onSubmit={handleAssignmentSubmit} className="flex flex-col flex-1 overflow-hidden">
                <div className="p-6 space-y-4 overflow-y-auto flex-1">
                  {activeMic && (
                    <div className="p-3 bg-blue-50 border border-blue-100 text-academic-blue text-xs font-semibold rounded-xl flex items-center gap-2 animate-pulse" role="status" aria-live="assertive">
                      <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping shrink-0" />
                      <span>Listening to voice... Speak clearly, and click the pulsing mic icon to stop and save.</span>
                    </div>
                  )}
                  {voiceError && (
                    <div className="p-4 bg-rose-50 border border-rose-100 text-rose-600 text-xs rounded-xl font-semibold flex items-center justify-between" role="alert">
                      <span>{voiceError}</span>
                      <button type="button" onClick={() => setVoiceError(null)} className="text-rose-500 hover:text-rose-700 text-xs font-bold font-mono ml-2">Dismiss</button>
                    </div>
                  )}
                  <div>
                    <label htmlFor="assign-course" className="edu-label">Associate with Course</label>
                    <select 
                      id="assign-course"
                      required
                      className="edu-input"
                      value={aCourseId}
                      onChange={e => setACourseId(e.target.value)}
                    >
                      <option value="">Select a course...</option>
                      {myCourses.map(c => (
                        <option key={c.id} value={c.id}>{c.title} ({c.courseCode})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="assign-title" className="edu-label">Assignment Title</label>
                    <div className="relative">
                      <input 
                        id="assign-title"
                        type="text" 
                        required 
                        placeholder="e.g. Midterm Essay" 
                        className="edu-input !pr-10"
                        value={aTitle}
                        onChange={e => setATitle(e.target.value)}
                      />
                      {accessibility.enableVoiceInput && (
                        <button 
                          type="button"
                          onClick={() => startVoiceInput('atitle', setATitle)}
                          className={`absolute right-3 top-2.5 transition-colors ${
                            activeMic === 'atitle' ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-academic-blue'
                          }`}
                          title="Voice typing"
                        >
                          <Mic className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="assign-desc" className="edu-label">Instructions / Description</label>
                    <div className="relative">
                      <textarea 
                        id="assign-desc"
                        required 
                        rows={4}
                        placeholder="Detail the expectations for this assignment..." 
                        className="edu-input resize-none !pr-10"
                        value={aDesc}
                        onChange={e => setADesc(e.target.value)}
                      />
                      {accessibility.enableVoiceInput && (
                        <button 
                          type="button"
                          onClick={() => startVoiceInput('adesc', setADesc)}
                          className={`absolute right-3 top-2.5 transition-colors ${
                            activeMic === 'adesc' ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-academic-blue'
                          }`}
                          title="Voice typing"
                        >
                          <Mic className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="assign-due" className="edu-label">Due Date</label>
                    <input 
                      id="assign-due"
                      type="date" 
                      required 
                      className="edu-input"
                      value={aDue}
                      onChange={e => setADue(e.target.value)}
                    />
                  </div>
                </div>

                <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3 shrink-0">
                  <button 
                    type="button" 
                    onClick={() => setIsAssignmentModalOpen(false)}
                    className="flex-1 py-2.5 rounded-lg border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 edu-button-primary"
                  >
                    {editingAssignmentId ? 'Save Changes' : 'Post Assignment'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}

        {selectedAssignmentForReview && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAssignmentForReview(null)}
              className="absolute inset-0 bg-edu-text/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden relative z-10 flex flex-col max-h-[90vh] sm:max-h-[85vh]"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50 shrink-0">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Review Submissions</h3>
                  <p className="text-xs text-gray-500 mt-1">{selectedAssignmentForReview.title} • {selectedAssignmentForReview.courseName}</p>
                </div>
                <button onClick={() => setSelectedAssignmentForReview(null)} className="text-gray-400 hover:text-gray-600 transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto space-y-4 flex-1">
                {getSubmissionsForAssignment(selectedAssignmentForReview.id).length === 0 ? (
                  <div className="text-center py-10">
                    <CheckSquare className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                    <p className="text-gray-500 font-medium">No submissions yet.</p>
                  </div>
                ) : (
                  getSubmissionsForAssignment(selectedAssignmentForReview.id).map(sub => (
                    <div key={sub.id} className="p-4 border border-gray-100 rounded-xl bg-gray-50/50">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-bold text-gray-800">{sub.studentName}</h4>
                          <span className="text-[10px] text-gray-400">{new Date(sub.submittedAt).toLocaleString()}</span>
                        </div>
                        {sub.fileLink && (
                          <a href={sub.fileLink} target="_blank" rel="noopener noreferrer" className="text-xs text-academic-blue font-bold flex items-center gap-1">
                            <FileText className="w-3 h-3" />
                            View Attachment
                          </a>
                        )}
                      </div>
                      <div className="p-3 bg-white border border-gray-100 rounded-lg text-sm text-gray-600 leading-relaxed">
                        {sub.content}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}

        {isModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-edu-text/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden relative z-10 flex flex-col max-h-[90vh] sm:max-h-[85vh]"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-blue-50/50 flex-shrink-0">
                <h3 className="text-xl font-bold text-academic-blue">{editingCourseId ? 'Edit Course' : 'Create New Course'}</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
                {activeMic && (
                  <div className="p-3 bg-blue-50 border border-blue-100 text-academic-blue text-xs font-semibold rounded-xl flex items-center gap-2 animate-pulse" role="status" aria-live="assertive">
                    <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping shrink-0" />
                    <span>Listening to voice... Speak clearly, and click the pulsing mic icon to stop and save.</span>
                  </div>
                )}
                {voiceError && (
                  <div className="p-4 bg-rose-50 border border-rose-100 text-rose-600 text-xs rounded-xl font-semibold flex items-center justify-between" role="alert">
                    <span>{voiceError}</span>
                    <button type="button" onClick={() => setVoiceError(null)} className="text-rose-500 hover:text-rose-700 text-xs font-bold font-mono ml-2">Dismiss</button>
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="course-code" className="edu-label">Course Code</label>
                    <input 
                      id="course-code"
                      type="text" 
                      required 
                      placeholder="e.g. CS101" 
                      className="edu-input uppercase"
                      value={courseCode}
                      onChange={e => setCourseCode(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="course-level" className="edu-label">Level / Year</label>
                    <select 
                      id="course-level"
                      className="edu-input"
                      value={level}
                      onChange={e => setLevel(e.target.value)}
                    >
                      <option>100 Level</option>
                      <option>200 Level</option>
                      <option>300 Level</option>
                      <option>400 Level</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="course-title" className="edu-label">Course Title</label>
                  <div className="relative">
                    <input 
                      id="course-title"
                      type="text" 
                      required 
                      placeholder="e.g. Introduction to Computer Science" 
                      className="edu-input !pr-10"
                      value={title}
                      onChange={e => setTitle(e.target.value)}
                    />
                    {accessibility.enableVoiceInput && (
                      <button 
                        type="button"
                        onClick={() => startVoiceInput('title', setTitle)}
                        className={`absolute right-3 top-2.5 transition-colors ${
                          activeMic === 'title' ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-academic-blue'
                        }`}
                        title="Speech to text"
                      >
                        <Mic className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="course-desc" className="edu-label">Description</label>
                  <div className="relative">
                    <textarea 
                      id="course-desc"
                      required 
                      rows={3}
                      placeholder="Briefly describe the course objectives and syllabus..." 
                      className="edu-input resize-none !pr-10"
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                    />
                    {accessibility.enableVoiceInput && (
                      <button 
                        type="button"
                        onClick={() => startVoiceInput('desc', setDescription)}
                        className={`absolute right-3 top-2.5 transition-colors ${
                          activeMic === 'desc' ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-academic-blue'
                        }`}
                        title="Speech to text"
                      >
                        <Mic className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="course-video" className="edu-label flex items-center gap-2">
                      <Video className="w-4 h-4 text-gray-400" />
                      <span>Video Link (Optional)</span>
                    </label>
                    <input 
                      id="course-video"
                      type="url" 
                      placeholder="YouTube or lecture URL" 
                      className="edu-input"
                      value={videoLink}
                      onChange={e => setVideoLink(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="course-pdf" className="edu-label flex items-center gap-2">
                      <FileText className="w-4 h-4 text-gray-400" />
                      <span>PDF Materials (Optional)</span>
                    </label>
                    <input 
                      id="course-pdf"
                      type="url" 
                      placeholder="Shared document URL" 
                      className="edu-input"
                      value={pdfLink}
                      onChange={e => setPdfLink(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="course-transcript" className="edu-label flex items-center gap-2">
                    <AlignLeft className="w-4 h-4 text-gray-400" />
                    <span>Lecture Transcript (Optional)</span>
                  </label>
                  <div className="relative">
                    <textarea 
                      id="course-transcript"
                      rows={3}
                      placeholder="Provide a text version of the lecture content for accessibility..." 
                      className="edu-input resize-none !pr-10"
                      value={transcript}
                      onChange={e => setTranscript(e.target.value)}
                    />
                    {accessibility.enableVoiceInput && (
                      <button 
                        type="button"
                        onClick={() => startVoiceInput('transcript', setTranscript)}
                        className={`absolute right-3 top-2.5 transition-colors ${
                          activeMic === 'transcript' ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-academic-blue'
                        }`}
                        title="Speech to text"
                      >
                        <Mic className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-2.5 rounded-lg border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 edu-button-primary"
                  >
                    {editingCourseId ? 'Save Changes' : 'Launch Course'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
