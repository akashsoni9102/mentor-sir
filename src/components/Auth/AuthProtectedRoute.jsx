import React from "react";
import { Navigate } from "react-router-dom";
import { getToken, getUser } from "../../utils/auth";

export const getDashboardPath = (user) => {
  if (!user) return "/";
  const role = user.role || "student";
  return role === "mentor" ? "/mentor" : "/student";
};

const AuthProtectedRoute = ({ children, requiredRole }) => {
  const token = getToken();
  const user = getUser();

  if (!token || !user) {
    return <Navigate to="/" replace state={{ openLogin: true }} />;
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