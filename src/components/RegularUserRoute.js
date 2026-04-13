import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Layout from './Layout';

const RegularUserLayout = () => {
  const { user, loading, isRegularUser } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (!isRegularUser) return <Navigate to="/dashboard" replace />;

  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};

export default RegularUserLayout;