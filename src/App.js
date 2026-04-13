import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import RegularUserLayout from './components/RegularUserLayout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import DonorApplication from './pages/DonorApplication';
import CreateBloodRequest from './pages/CreateBloodRequest';
import BloodRequests from './pages/BloodRequests';
import RequestDetail from './pages/RequestDetail';
import AdminDonors from './pages/AdminDonors';
import DonorDirectory from './pages/DonorDirectory';
import MyRequests from './pages/MyRequests';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public routes – no header/sidebar */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Regular User routes – with Layout (header + sidebar) */}
          <Route element={<RegularUserLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/donors" element={<DonorDirectory />} />
            <Route path="/requests/create" element={<CreateBloodRequest />} />
            <Route path="/requests" element={<BloodRequests />} />
            <Route path="/requests/:id" element={<RequestDetail />} />
            <Route path="/my-requests" element={<MyRequests />} />
            <Route path="/donor/apply" element={<DonorApplication />} />
          </Route>

          {/* Admin routes – using their own layout (no RegularUserLayout) */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/admin/donors" element={
            <ProtectedRoute>
              <AdminDonors />
            </ProtectedRoute>
          } />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;