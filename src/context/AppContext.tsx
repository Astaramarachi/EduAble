/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppState, User, Course, AccessibilitySettings, Assignment, Submission } from '../types';
import { BUILTIN_COURSES, BUILTIN_ASSIGNMENTS } from '../data/builtinCourses';

interface AppContextType extends AppState {
  login: (user: User) => void;
  logout: () => void;
  registerUser: (user: User) => void;
  addCourse: (course: Course) => void;
  updateCourse: (courseId: string, updated: Partial<Course>) => void;
  deleteCourse: (courseId: string) => void;
  enrollInCourse: (courseId: string, userId: string) => void;
  updateAccessibility: (settings: Partial<AccessibilitySettings>) => void;
  trackInteraction: (materialId: string) => void;
  addAssignment: (assignment: Assignment) => void;
  updateAssignment: (assignmentId: string, updated: Partial<Assignment>) => void;
  deleteAssignment: (assignmentId: string) => void;
  submitAssignment: (submission: Submission) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'eduable_v1';

const INITIAL_STATE: AppState = {
  users: [],
  courses: BUILTIN_COURSES,
  assignments: BUILTIN_ASSIGNMENTS,
  submissions: [],
  currentUser: null,
  accessibility: {
    largeText: false,
    highContrast: false,
    simplifiedUI: false,
    largeTargets: false,
    enableTTS: false,
    enableVoiceInput: false,
    enableVoiceCommands: false,
  },
  analytics: {
    accessibilityUsage: {
      largeText: 0,
      highContrast: 0,
      simplifiedUI: 0,
      largeTargets: 0,
      enableTTS: 0,
      enableVoiceInput: 0,
      enableVoiceCommands: 0,
    },
    interactedMaterials: [],
  },
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && saved !== 'undefined') {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          // Sync and update built-in courses with the latest static data, while keeping dynamic properties (like students enrolled)
          const mergedCourses = (parsed.courses || [])
            .map((c: any) => {
              const isBuiltIn = c.isBuiltIn || (c.id && c.id.startsWith('builtin-')) || (c.courseCode && BUILTIN_COURSES.some(b => b.courseCode === c.courseCode));
              if (isBuiltIn) {
                const freshBuiltin = BUILTIN_COURSES.find(b => b.id === c.id || (c.courseCode && b.courseCode === c.courseCode));
                if (freshBuiltin) {
                  return {
                    ...freshBuiltin,
                    students: c.students || [] // preserve student enrollment
                  };
                }
              }
              return c;
            })
            .filter((c: any) => {
              // Keep custom courses and built-in courses that still exist
              const isBuiltIn = c.isBuiltIn || (c.id && c.id.startsWith('builtin-')) || (c.courseCode && BUILTIN_COURSES.some(b => b.courseCode === c.courseCode));
              return !isBuiltIn || BUILTIN_COURSES.some(builtin => builtin.id === c.id || builtin.courseCode === c.courseCode);
            });

          // Add any new BUILTIN_COURSES that aren't present in mergedCourses yet
          BUILTIN_COURSES.forEach(builtin => {
            if (!mergedCourses.some(c => c.id === builtin.id || c.courseCode === builtin.courseCode)) {
              mergedCourses.push(builtin);
            }
          });

          // Sync and update built-in assignments with the latest static data
          const mergedAssignments = (parsed.assignments || [])
            .map((a: any) => {
              const isBuiltIn = (a.id && a.id.startsWith('builtin-')) || BUILTIN_ASSIGNMENTS.some(b => b.id === a.id);
              if (isBuiltIn) {
                const freshBuiltin = BUILTIN_ASSIGNMENTS.find(b => b.id === a.id || b.title === a.title);
                if (freshBuiltin) {
                  return {
                    ...freshBuiltin
                  };
                }
              }
              return a;
            })
            .filter((a: any) => {
              // Keep custom assignments and built-in assignments that still exist
              const isBuiltIn = (a.id && a.id.startsWith('builtin-')) || BUILTIN_ASSIGNMENTS.some(b => b.id === a.id);
              return !isBuiltIn || BUILTIN_ASSIGNMENTS.some(b => b.id === a.id);
            });

          // Add any new BUILTIN_ASSIGNMENTS that aren't present in mergedAssignments yet
          BUILTIN_ASSIGNMENTS.forEach(builtin => {
            if (!mergedAssignments.some(a => a.id === builtin.id)) {
              mergedAssignments.push(builtin);
            }
          });

          // Ensure accessibility and analytics settings are always present
          return {
            ...INITIAL_STATE,
            ...parsed,
            courses: mergedCourses,
            assignments: mergedAssignments,
            accessibility: {
              ...INITIAL_STATE.accessibility,
              ...(parsed.accessibility || {}),
            },
            analytics: {
              ...INITIAL_STATE.analytics,
              ...(parsed.analytics || {}),
              accessibilityUsage: {
                ...INITIAL_STATE.analytics.accessibilityUsage,
                ...(parsed.analytics?.accessibilityUsage || {}),
              }
            },
            submissions: parsed.submissions || [],
          } as AppState;
        }
      }
    } catch (error) {
      console.error('Failed to load state from localStorage:', error);
    }
    return INITIAL_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn('Failed to save state to localStorage:', error);
    }
  }, [state]);

  const login = (user: User) => {
    setState((prev) => ({ ...prev, currentUser: user }));
  };

  const logout = () => {
    setState((prev) => ({ ...prev, currentUser: null }));
  };

  const registerUser = (user: User) => {
    setState((prev) => ({
      ...prev,
      users: [...prev.users, user],
    }));
  };

  const addCourse = (course: Course) => {
    setState((prev) => ({
      ...prev,
      courses: [...prev.courses, course],
    }));
  };

  const updateCourse = (courseId: string, updated: Partial<Course>) => {
    setState((prev) => {
      const course = prev.courses.find(c => c.id === courseId);
      if (course?.isBuiltIn) return prev; // Guard built-in courses from being updated
      return {
        ...prev,
        courses: prev.courses.map((c) => (c.id === courseId ? { ...c, ...updated } : c)),
      };
    });
  };

  const deleteCourse = (courseId: string) => {
    setState((prev) => {
      const course = prev.courses.find(c => c.id === courseId);
      if (course?.isBuiltIn) return prev; // Guard built-in courses from being deleted
      return {
        ...prev,
        courses: prev.courses.filter((c) => c.id !== courseId),
      };
    });
  };

  const enrollInCourse = (courseId: string, userId: string) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((course) => {
        if (course.id === courseId && !course.students.includes(userId)) {
          return { ...course, students: [...course.students, userId] };
        }
        return course;
      }),
    }));
  };

  const updateAccessibility = (newSettings: Partial<AccessibilitySettings>) => {
    setState((prev) => {
      const nextUsage = { ...prev.analytics.accessibilityUsage };
      
      // Increment usage count when a feature is turned ON
      Object.entries(newSettings).forEach(([key, value]) => {
        if (value === true && key in nextUsage) {
          nextUsage[key as keyof typeof nextUsage]++;
        }
      });

      return {
        ...prev,
        accessibility: { ...prev.accessibility, ...newSettings },
        analytics: {
          ...prev.analytics,
          accessibilityUsage: nextUsage,
        }
      };
    });
  };

  const trackInteraction = (materialId: string) => {
    setState((prev) => {
      if (prev.analytics.interactedMaterials.includes(materialId)) return prev;
      return {
        ...prev,
        analytics: {
          ...prev.analytics,
          interactedMaterials: [...prev.analytics.interactedMaterials, materialId],
        }
      };
    });
  };

  const addAssignment = (assignment: Assignment) => {
    setState((prev) => ({
      ...prev,
      assignments: [...prev.assignments, assignment],
    }));
  };

  const updateAssignment = (assignmentId: string, updated: Partial<Assignment>) => {
    setState((prev) => {
      if (assignmentId.startsWith('builtin-')) return prev; // Guard built-in assignments from being updated
      return {
        ...prev,
        assignments: prev.assignments.map((a) => (a.id === assignmentId ? { ...a, ...updated } : a)),
      };
    });
  };

  const deleteAssignment = (assignmentId: string) => {
    if (assignmentId.startsWith('builtin-')) return; // Guard built-in assignments from being deleted
    setState((prev) => ({
      ...prev,
      assignments: prev.assignments.filter((a) => a.id !== assignmentId),
      submissions: prev.submissions.filter((s) => s.assignmentId !== assignmentId),
    }));
  };

  const submitAssignment = (submission: Submission) => {
    setState((prev) => ({
      ...prev,
      submissions: [...prev.submissions, submission],
    }));
  };

  return (
    <AppContext.Provider 
      value={{ 
        ...state, 
        login, 
        logout, 
        registerUser, 
        addCourse, 
        updateCourse,
        deleteCourse, 
        enrollInCourse,
        updateAccessibility,
        trackInteraction,
        addAssignment,
        updateAssignment,
        deleteAssignment,
        submitAssignment
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
