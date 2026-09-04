import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../services/auth.service";
import {
  completeAuthSession,
  getAuthSession,
  getStoredToken,
  getDashboardPath,
  clearAuthSession,
} from "../auth.utils";
import { normalizeRole } from "../auth.constants";


const AuthProtectedRoute = ({ children, requiredRole }) => {
  const { token, user } = getAuthSession();
  const hasSession = Boolean(token && user);
  const [isChecking, setIsChecking] = useState(hasSession);
  const [verifiedUser, setVerifiedUser] = useState(null);

  useEffect(() => {
    let isMounted = true;

    if (!hasSession) {
      setIsChecking(false);
      return () => {
        isMounted = false;
      };
    }

    getCurrentUser()
      .then((serverUser) => {
        if (!isMounted) return;
        if (!serverUser) {
          clearAuthSession();
          setVerifiedUser(null);
          return;
        }

        completeAuthSession(getStoredToken() || token, serverUser);
        setVerifiedUser(serverUser);
      })
      .catch(() => {
        if (!isMounted) return;
        clearAuthSession();
        setVerifiedUser(null);
      })
      .finally(() => {
        if (isMounted) setIsChecking(false);
      });

    return () => {
      isMounted = false;
    };
  }, [token, hasSession]);

  if (!hasSession) {
    return <Navigate to="/" replace />;
  }

  if (isChecking || !verifiedUser) {
    if (isChecking) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600" />
        </div>
      );
    }
    return <Navigate to="/" replace />;
  }

  const role = normalizeRole(verifiedUser.role);

  if (requiredRole && role !== requiredRole.toUpperCase()) {
    const correctPath = getDashboardPath({ ...verifiedUser, role });
    if (correctPath !== "/") {
      return <Navigate to={correctPath} replace />;
    }
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AuthProtectedRoute;
