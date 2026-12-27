import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

export const ProtectedAdminRoute: React.FC = () => {
  const token = localStorage.getItem('gy_admin_token');
  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }
  return <Outlet />;
};
