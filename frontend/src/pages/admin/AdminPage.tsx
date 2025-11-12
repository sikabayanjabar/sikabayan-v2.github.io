import { Routes, Route, Link, Navigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import AdminDashboard from "./AdminDashboard";
import Sidebar from "@/components/Sidebar";

export default function AdminPage() {
  const { user } = useAuthStore();

  // Check if user is admin
  if (user?.role !== "admin") {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto bg-red-50 border-2 border-red-200 rounded-xl p-8 text-center">
          <div className="text-6xl mb-4">🚫</div>
          <h2 className="text-2xl font-bold text-red-800 mb-2">
            Access Denied
          </h2>
          <p className="text-red-600 mb-6">
            You need admin privileges to access this page.
          </p>
          <Link to="/dashboard" className="btn btn-primary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Sidebar />
      <div className="min-h-screen bg-gray-50 ml-64">
        {/* Admin Navigation */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center space-x-8 h-16">
              <Link
                to="/admin"
                className="text-gray-700 hover:text-orange-600 font-semibold transition"
              >
                📊 Dashboard
              </Link>
              <Link
                to="/admin/users"
                className="text-gray-700 hover:text-orange-600 font-semibold transition"
              >
                👥 Users
              </Link>
              <Link
                to="/admin/contents"
                className="text-gray-700 hover:text-orange-600 font-semibold transition"
              >
                📚 Contents
              </Link>
              <Link
                to="/admin/media"
                className="text-gray-700 hover:text-orange-600 font-semibold transition"
              >
                🎬 Media
              </Link>
            </div>
          </div>
        </div>

        {/* Admin Routes */}
        <Routes>
          <Route index element={<AdminDashboard />} />
          <Route
            path="users"
            element={
              <div className="p-8 text-center">
                Users Management - Coming Soon
              </div>
            }
          />
          <Route
            path="contents"
            element={
              <div className="p-8 text-center">
                Contents Management - Coming Soon
              </div>
            }
          />
          <Route
            path="media"
            element={
              <div className="p-8 text-center">
                Media Management - Coming Soon
              </div>
            }
          />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </div>
    </>
  );
}
