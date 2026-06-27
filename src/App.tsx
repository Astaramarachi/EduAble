/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { LecturerDashboard } from './pages/LecturerDashboard';
import { StudentDashboard } from './pages/StudentDashboard';

function ProtectedRoute({ children, role }: { children: React.ReactNode; role?: 'lecturer' | 'student' }) {
  const { currentUser } = useAppContext();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Double check role existence to prevent runtime crashes
  if (!currentUser.role) {
    return <Navigate to="/login" replace />;
  }

  if (role && currentUser.role !== role) {
    return <Navigate to={currentUser.role === 'lecturer' ? '/lecturer' : '/student'} replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  const { currentUser } = useAppContext();

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/login" element={!currentUser ? <Login /> : <Navigate to={currentUser.role === 'lecturer' ? '/lecturer' : '/student'} replace />} />
          <Route path="/signup" element={!currentUser ? <Signup /> : <Navigate to={currentUser.role === 'lecturer' ? '/lecturer' : '/student'} replace />} />
          
          <Route 
            path="/lecturer" 
            element={
              <ProtectedRoute role="lecturer">
                <LecturerDashboard />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/student" 
            element={
              <ProtectedRoute role="student">
                <StudentDashboard />
              </ProtectedRoute>
            } 
          />

          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  );
}
