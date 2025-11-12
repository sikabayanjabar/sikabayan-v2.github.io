import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  Home,
  BookOpen,
  Gamepad2,
  User,
  LogOut,
  LayoutDashboard,
  Award,
  Crown,
  Book,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";

interface SidebarProps {
  onCollapse?: (collapsed: boolean) => void;
}

export default function Sidebar({ onCollapse }: SidebarProps) {
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const [isCollapsed, setIsCollapsed] = useState(false);
  // Notify parent when collapse state changes
  const handleToggle = () => {
    setIsCollapsed((prev) => {
      if (onCollapse) onCollapse(!prev);
      return !prev;
    });
  };

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Pembelajaran",
      path: "/learning",
      icon: <BookOpen size={20} />,
    },
    {
      name: "Games",
      path: "/games",
      icon: <Gamepad2 size={20} />,
    },
    {
      name: "Story Book",
      path: "/story-book",
      icon: <Book size={20} />,
    },
    {
      name: "Profil",
      path: "/profile",
      icon: <User size={20} />,
    },
  ];

  const adminMenuItems =
    user?.role === "admin"
      ? [
          {
            name: "Admin Panel",
            path: "/admin",
            icon: <Crown size={20} />,
          },
        ]
      : [];

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside
      className={`fixed left-0 top-16 h-[calc(100vh-4rem)] ${
        isCollapsed
          ? "bg-transparent border-none"
          : "bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800"
      } shadow-lg overflow-y-auto z-40 transition-all duration-300 ${
        isCollapsed ? "w-20" : "w-64"
      } flex flex-col items-center`}
    >
      {/* User Icon Toggle - only one button, small size */}
      <button
        onClick={handleToggle}
        className="mt-6 mb-2 ml-2 w-[30px] h-[30px] bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-full flex items-center justify-center shadow hover:scale-105 transition"
        title={isCollapsed ? "Tampilkan Sidebar" : "Sembunyikan Sidebar"}
        style={{ minWidth: 30, minHeight: 30, maxWidth: 30, maxHeight: 30 }}
      >
        <User size={18} />
      </button>

      {/* Sidebar content hanya muncul jika tidak collapse */}
      {!isCollapsed && (
        <div className="w-full px-4">
          {/* User Info */}
          <div className="mb-6 p-4 bg-gradient-to-r from-orange-500 to-blue-500 rounded-lg text-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg flex-shrink-0">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="font-semibold text-sm">{user?.name}</h3>
                <p className="text-xs opacity-90">{user?.email}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Award size={16} />
              <span className="text-sm">Level {user?.level || 1}</span>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="space-y-2">
            {[...menuItems, ...adminMenuItems].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  isActive(item.path)
                    ? "bg-gradient-to-r from-orange-500 to-blue-500 text-white"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
          </nav>

          {/* Divider */}
          <div className="my-4 border-t border-gray-200 dark:border-gray-700"></div>

          {/* Bottom Actions */}
          <div className="space-y-2">
            <Link
              to="/"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              <Home size={20} />
              <span className="font-medium">Beranda</span>
            </Link>
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
