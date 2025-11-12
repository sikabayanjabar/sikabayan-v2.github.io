import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  User,
  LogOut,
  Home,
  Search,
  Globe,
  ChevronDown,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { useSidebarStore } from "@/store/sidebarStore";

export default function Header() {
  const { isCollapsed, toggleSidebar } = useSidebarStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [language, setLanguage] = useState<"ID" | "EN">("ID");
  const { isAuthenticated, user, logout } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();

  // Check if current page is dashboard/authenticated page
  const isDashboardPage = [
    "/dashboard",
    "/profile",
    "/learning",
    "/games",
    "/admin",
  ].some((path) => location.pathname.startsWith(path));

  const showMainMenu = !isAuthenticated || !isDashboardPage;

  useEffect(() => {
    // Set theme to light permanently
    document.documentElement.setAttribute("data-theme", "light");

    // Load language from localStorage
    const savedLanguage = localStorage.getItem("language") as
      | "ID"
      | "EN"
      | null;
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  // Handle hash scrolling after navigation
  useEffect(() => {
    if (location.hash) {
      const elementId = location.hash.replace("#", "");
      setTimeout(() => {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  }, [location]);

  const toggleLanguage = () => {
    const newLanguage = language === "ID" ? "EN" : "ID";
    setLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Redirect to games page with search query
      navigate(`/games?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setIsSearchOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            {isAuthenticated && user && (
              <button
                onClick={toggleSidebar}
                className="w-[32px] h-[32px] bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-full flex items-center justify-center shadow hover:scale-105 transition"
                title={
                  isCollapsed ? "Tampilkan Sidebar" : "Sembunyikan Sidebar"
                }
                style={{
                  minWidth: 32,
                  minHeight: 32,
                  maxWidth: 32,
                  maxHeight: 32,
                }}
              >
                <User size={18} />
              </button>
            )}
            <Link
              to="/"
              className="flex items-center gap-3 hover:opacity-90 transition bg-white px-3 py-1.5 rounded-lg shadow-sm h-12"
            >
              <img
                src="/assets/images/logo-sikabayan.png"
                alt="Logo Sikabayan"
                className="h-full w-auto object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </Link>
          </div>

          {/* Desktop Navigation - Hidden when in dashboard */}
          {showMainMenu && (
            <div className="hidden md:flex items-center gap-8">
              <Link
                to="/#beranda"
                className="text-gray-700 hover:text-orange-500 transition font-medium"
              >
                Beranda
              </Link>
              <Link
                to="/games"
                className="text-gray-700 hover:text-orange-500 transition font-medium"
              >
                Games
              </Link>
              <Link
                to="/#testimoni"
                className="text-gray-700 hover:text-orange-500 transition font-medium"
              >
                Testimoni
              </Link>
              <Link
                to="/#contact"
                className="text-gray-700 hover:text-orange-500 transition font-medium"
              >
                Kontak
              </Link>
            </div>
          )}

          {/* Right Side Controls */}
          <div className="flex items-center gap-3">
            {/* Search Bar */}
            <div className="hidden md:flex items-center">
              {isSearchOpen ? (
                <form
                  onSubmit={handleSearch}
                  className="flex items-center gap-2 animate-fadeIn"
                >
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari level, materi..."
                    className="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
                  >
                    <Search size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchQuery("");
                    }}
                    className="px-3 py-2 text-gray-600 hover:text-gray-800 transition"
                  >
                    <X size={18} />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition text-gray-800"
                  aria-label="Search"
                >
                  <Search size={18} />
                  <span className="text-sm font-medium">Cari</span>
                </button>
              )}
            </div>

            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-gray-200 hover:bg-orange-500 hover:text-white rounded-lg transition text-gray-800 font-semibold text-sm"
              aria-label="Switch language"
            >
              <span>{language}</span>
              <Globe size={16} />
            </button>

            {/* User Menu / Login Button */}
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-gray-200 hover:bg-gray-300 rounded-lg transition"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-gray-800 font-medium text-sm max-w-[100px] truncate">
                    {user.name}
                  </span>
                  <ChevronDown
                    size={16}
                    className="text-gray-600 dark:text-gray-400"
                  />
                </button>

                {/* Dropdown Menu */}
                {isUserMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setIsUserMenuOpen(false)}
                    ></div>
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50">
                      <Link
                        to="/dashboard"
                        className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-orange-50 transition border-b border-gray-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Home size={18} />
                        <span className="font-medium">Dashboard</span>
                      </Link>
                      <Link
                        to="/profile"
                        className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-orange-50 transition border-b border-gray-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <User size={18} />
                        <span className="font-medium">Profil Saya</span>
                      </Link>
                      {user.role === "admin" && (
                        <Link
                          to="/admin"
                          className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-orange-50 transition border-b border-gray-100"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <User size={18} />
                          <span className="font-medium">Admin Panel</span>
                        </Link>
                      )}
                      <button
                        onClick={() => {
                          logout();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 transition"
                      >
                        <LogOut size={18} />
                        <span className="font-medium">Keluar</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:inline-block px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition"
              >
                Masuk
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-800"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="px-4 mb-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari level, materi..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
                >
                  <Search size={18} />
                </button>
              </div>
            </form>

            <nav className="flex flex-col gap-2">
              <Link
                to="/#beranda"
                className="px-4 py-2 text-gray-800 hover:bg-gray-100 rounded transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Beranda
              </Link>
              <Link
                to="/games"
                className="px-4 py-2 text-gray-800 hover:bg-gray-100 rounded transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Games
              </Link>
              <Link
                to="/#testimoni"
                className="px-4 py-2 text-gray-800 hover:bg-gray-100 rounded transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Testimoni
              </Link>
              <Link
                to="/#contact"
                className="px-4 py-2 text-gray-800 hover:bg-gray-100 rounded transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Kontak
              </Link>

              {/* Mobile Language Toggle */}
              <div className="flex items-center justify-between px-4 py-2 mt-2 border-t border-gray-200">
                <span className="text-gray-800 text-sm font-medium">
                  Language
                </span>
                <button
                  onClick={toggleLanguage}
                  className="px-3 py-1 bg-gray-200 rounded-lg text-sm text-gray-800 font-semibold"
                >
                  {language}
                </button>
              </div>

              {isAuthenticated && user ? (
                <>
                  <Link
                    to="/dashboard"
                    className="px-4 py-2 text-gray-800 hover:bg-gray-100 rounded transition border-t border-gray-200 mt-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/profile"
                    className="px-4 py-2 text-gray-800 hover:bg-gray-100 rounded transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Profil
                  </Link>
                  {user.role === "admin" && (
                    <Link
                      to="/admin"
                      className="px-4 py-2 text-gray-800 hover:bg-gray-100 rounded transition"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Admin Panel
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      setIsMenuOpen(false);
                    }}
                    className="px-4 py-2 text-left text-red-600 hover:bg-red-50 rounded transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-4 py-2 text-gray-800 hover:bg-gray-100 rounded transition mt-2 border-t border-gray-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Masuk
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2 text-white bg-orange-500 hover:bg-orange-600 rounded transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Daftar
                  </Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </nav>
  );
}
