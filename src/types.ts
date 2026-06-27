/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'lecturer' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface LectureNoteSection {
  title: string;
  content: string;
}

export interface Course {
  id: string;
  title: string;
  courseCode: string;
  description: string;
  level: string;
  instructorId: string;
  lecturerName: string;
  createdAt: string;
  students: string[]; // User IDs
  videoLink?: string;
  pdfMaterials?: string[];
  lectureNotes?: LectureNoteSection[];
  transcript?: string;
  isEdited?: boolean;
  lastEdited?: string;
  isBuiltIn?: boolean;
}

export interface AccessibilitySettings {
  largeText: boolean;
  highContrast: boolean;
  simplifiedUI: boolean;
  largeTargets: boolean;
  enableTTS: boolean;
  enableVoiceInput: boolean;
  enableVoiceCommands: boolean;
}

export interface Analytics {
  accessibilityUsage: {
    largeText: number;
    highContrast: number;
    simplifiedUI: number;
    largeTargets: number;
    enableTTS: number;
    enableVoiceInput: number;
    enableVoiceCommands: number;
  };
  interactedMaterials: string[]; // IDs of materials/courses accessed
}

export interface Assignment {
  id: string;
  courseId: string;
  courseName: string;
  title: string;
  description: string;
  dueDate: string;
  lecturerId: string;
  lecturerName: string;
  createdAt: string;
  isEdited?: boolean;
  lastEdited?: string;
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName: string;
  content: string;
  fileLink?: string;
  submittedAt: string;
  grade?: string;
}

export interface AppState {
  users: User[];
  courses: Course[];
  assignments: Assignment[];
  submissions: Submission[];
  currentUser: User | null;
  accessibility: AccessibilitySettings;
  analytics: Analytics;
}
