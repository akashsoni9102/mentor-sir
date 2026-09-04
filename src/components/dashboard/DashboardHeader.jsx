import React from "react";
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { getUser, getUserDisplayName, logout } from "../../features/auth/auth.utils";

const DashboardHeader = ({ title, subtitle }) => {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to logout?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#7c3aed",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, logout",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      logout();
      navigate("/", { replace: true });
      window.location.reload();
    }
  };

  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-purple-100 sticky top-0 z-20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs sm:text-sm text-purple-600/80 mt-0.5">{subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
          <div className="text-right">
            <p className="text-sm sm:text-base font-semibold text-gray-900 truncate max-w-[160px] sm:max-w-[220px]">
              {getUserDisplayName(user)}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 truncate max-w-[160px] sm:max-w-[220px]">
              {user?.email || ""}
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="p-2 rounded-lg text-purple-700 hover:bg-purple-50 transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
