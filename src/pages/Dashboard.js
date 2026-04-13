import React from 'react';
import { useAuth } from '../context/AuthContext';
import RegularUserDashboard from './dashboards/RegularUserDashboard';
import DonorDashboard from './dashboards/DonorDashboard';
import AdminDashboard from './AdminDashboard';

const Dashboard = () => {
  const { user, loading, isRegularUser, isDonor, isAdmin } = useAuth();

  if (loading) return <div className="container">Loading...</div>;
  if (!user) return <div className="container">Please log in.</div>;

  // Admin Dashboard
  if (isAdmin) return <AdminDashboard />;

  // Donor Dashboard
  if (isDonor) return <DonorDashboard />;

  // Regular User Dashboard
  if (isRegularUser) return <RegularUserDashboard />;

  return null;
};

export default Dashboard;