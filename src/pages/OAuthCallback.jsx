import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { setToken, setUser } from "../utils/auth";
import { Loader2 } from "lucide-react";
import Swal from "sweetalert2";

/**
 * OAuth Callback Handler Page
 * Handles redirect from OAuth providers (Google, GitHub)
 * Processes auth token and user data
 */
const OAuthCallback = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isProcessing, setIsProcessing] = useState(true);

  useEffect(() => {
    const processCallback = async () => {
      try {
        const token = searchParams.get("token");
        const userParam = searchParams.get("user");
        const error = searchParams.get("error");

        if (error) {
          throw new Error(`Authentication failed: ${error}`);
        }

        if (!token) {
          throw new Error("No authentication token received");
        }

        // Parse user data from URL parameter
        const user = userParam ? JSON.parse(decodeURIComponent(userParam)) : null;

        if (!user) {
          throw new Error("No user data received");
        }

        // Store token and user in localStorage
        setToken(token);
        setUser(user);

        // Show success message
        await Swal.fire({
          title: "Welcome! ✅",
          text: `Logged in as ${user.name}`,
          icon: "success",
          confirmButtonColor: "#9929EA",
          timer: 2000,
          timerProgressBar: true,
        });

        // Redirect to dashboard or home
        navigate("/", { replace: true });
      } catch (error) {
        console.error("OAuth Callback Error:", error);

        // Show error message
        await Swal.fire({
          title: "Authentication Failed ❌",
          text: error.message || "Failed to complete authentication",
          icon: "error",
          confirmButtonColor: "#9929EA",
        });

        // Redirect to login
        navigate("/", { replace: true });
      } finally {
        setIsProcessing(false);
      }
    };

    processCallback();
  }, [searchParams, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <div className="flex flex-col items-center space-y-6">
          <div className="bg-gradient-to-br from-purple-500 to-blue-600 rounded-full p-4">
            <Loader2 className="w-8 h-8 text-white animate-spin" />
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Completing Login</h2>
            <p className="text-gray-600">Please wait while we verify your credentials...</p>
          </div>

          <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-blue-600 animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OAuthCallback;
