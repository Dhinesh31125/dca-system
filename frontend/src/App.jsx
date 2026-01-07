import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/auth/Login';
import AdminDashboard from './components/dashboards/AdminDashboard';
import FinanceDashboard from './components/dashboards/FinanceDashboard';
import DCADashboard from './components/dashboards/DCADashboard';
import AuditorDashboard from './components/dashboards/AuditorDashboard';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles, currentUser }) => {
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('fedexDcaUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    localStorage.setItem('fedexDcaUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('fedexDcaUser');
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={
            currentUser ? (
              <Navigate to={`/${currentUser.role.toLowerCase()}`} replace />
            ) : (
              <Login onLogin={handleLogin} />
            )
          } 
        />
        
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute currentUser={currentUser} allowedRoles={['admin']}>
              <AdminDashboard user={currentUser} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/finance/*"
          element={
            <ProtectedRoute currentUser={currentUser} allowedRoles={['finance']}>
              <FinanceDashboard user={currentUser} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/dca/*"
          element={
            <ProtectedRoute currentUser={currentUser} allowedRoles={['dca']}>
              <DCADashboard user={currentUser} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/auditor/*"
          element={
            <ProtectedRoute currentUser={currentUser} allowedRoles={['auditor']}>
              <AuditorDashboard user={currentUser} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />
        
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

const UnauthorizedPage = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="text-center">
      <h1 className="text-4xl mb-4">403 - Unauthorized</h1>
      <p className="text-gray-600 mb-4">You don't have permission to access this page.</p>
      <a href="/login" className="text-purple-600 hover:text-purple-800">Return to Login</a>
    </div>
  </div>
);

export default App;
