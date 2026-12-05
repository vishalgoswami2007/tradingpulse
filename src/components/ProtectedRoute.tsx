// src/components/ProtectedRoute.tsx

import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {

  const isAuthenticated = localStorage.getItem("token") !== null;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}