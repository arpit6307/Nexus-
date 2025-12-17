import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Layout & Security Components
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Page Imports
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Attendance from './pages/Attendance';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Unauthorized from './pages/Unauthorized';

const App = () => {
  const { user, loading } = useAuth();

  // Global Loading State (Matches app.css loader)
  if (loading) {
    return (
      <div className="nf-loader-container">
        <div className="nf-loader"></div>
      </div>
    );
  }

  return (
    <Routes>
      {/* --- Public Routes (Only accessible when NOT logged in) --- */}
      <Route 
        path="/login" 
        element={!user ? <Login /> : <Navigate to="/" />} 
      />
      <Route 
        path="/signup" 
        element={!user ? <Signup /> : <Navigate to="/" />} 
      />
      <Route 
        path="/forgot-password" 
        element={!user ? <ForgotPassword /> : <Navigate to="/" />} 
      />

      {/* --- Protected Routes (Require Authentication) --- */}
      <Route path="/" element={
        <ProtectedRoute>
          <Layout><Dashboard /></Layout>
        </ProtectedRoute>
      } />

      <Route path="/attendance" element={
        <ProtectedRoute>
          <Layout><Attendance /></Layout>
        </ProtectedRoute>
      } />

      {/* --- Admin Only Routes (Role-Based Access) --- */}
      <Route path="/employees" element={
        <ProtectedRoute adminOnly={true}>
          <Layout><Employees /></Layout>
        </ProtectedRoute>
      } />

      {/* --- System Routes --- */}
      <Route path="/unauthorized" element={<Unauthorized />} />
      
      {/* Redirect any unknown routes to Dashboard or Login */}
      <Route path="*" element={<Navigate to={user ? "/" : "/login"} />} />
    </Routes>
  );
};

export default App;