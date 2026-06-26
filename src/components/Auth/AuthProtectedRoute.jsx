import React from "react";
import { Navigate } from "react-router-dom";
import { getAuthSession, getDashboardPath } from "../../utils/auth";

export { getDashboardPath };

const AuthProtectedRoute = ({ children, requiredRole }) => {
  const { token, user } = getAuthSession();

  if (!token || !user) {
    return <Navigate to="/" replace />;
  }

  const role = user.role || "student";

  if (requiredRole && role !== requiredRole) {
    const correctPath = getDashboardPath({ ...user, role });
    if (correctPath !== "/") {
      return <Navigate to={correctPath} replace />;
    }
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AuthProtectedRoute;
