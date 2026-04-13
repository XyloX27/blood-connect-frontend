import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Layout from './Layout';

const RegularUserLayout = () => {
  const { user, loading, isRegularUser, isDonor } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  
  // Allow both regular users and donors (admins have separate routes)
  if (!isRegularUser && !isDonor) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};

export default RegularUserLayout;