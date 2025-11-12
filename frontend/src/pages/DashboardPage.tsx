import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Trophy,
  Target,
  Star,
  TrendingUp,
  Gamepad2,
  BookOpen,
  Award,
  Clock,
} from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { useAuthStore } from "@/store/authStore";
import Sidebar from "@/components/Sidebar";
// Ensure SidebarProps type is imported if needed

interface DashboardData {
  levels_played: number;
  levels_completed: number;
  average_score: number;
  total_time: number;
  highest_level: number;
  accuracy_rate: number;
  recent_activities: any[];
  achievements: any[];
}

export default function DashboardPage() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  // Sidebar collapse state
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        "http://127.0.0.1:8000/api/progress/dashboard",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setDashboardData(response.data);
    } catch (error) {
      console.error("Error fetching dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}j ${minutes}m`;
    return `${minutes}m`;
  };

  return (
    <>
      <Sidebar onCollapse={setIsSidebarCollapsed} />
      <div
        className={`min-h-screen bg-gray-50 transition-all duration-300
          md:${isSidebarCollapsed ? "ml-20" : "ml-64"} ml-0
        `}
      >
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-orange-500 to-blue-500 text-white py-12">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-4xl font-bold mb-2">
                Wilujeng Sumping, {user?.name}! 👋
              </h1>
              <p className="text-xl opacity-90">
                Mari lanjutkan perjalanan belajar Aksara Sunda Anda
              </p>
            </motion.div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              icon={<Gamepad2 />}
              label="Games Dimainkan"
              value={dashboardData?.levels_played || 0}
              color="from-blue-500 to-blue-600"
            />
            <StatsCard
              icon={<Trophy />}
              label="Level Selesai"
              value={dashboardData?.levels_completed || 0}
              color="from-green-500 to-green-600"
            />
            <StatsCard
              icon={<Star />}
              label="Rata-rata Skor"
              value={Math.round(dashboardData?.average_score || 0)}
              color="from-yellow-500 to-yellow-600"
            />
            <StatsCard
              icon={<Target />}
              label="Level Tertinggi"
              value={dashboardData?.highest_level || 0}
              color="from-purple-500 to-purple-600"
            />
          </div>

          {/* Progress Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Progress Bar */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="text-orange-500" />
                Progress Belajar
              </h2>
              <div className="space-y-4">
                <ProgressItem
                  label="Huruf (Level 1-5)"
                  current={Math.min(dashboardData?.highest_level || 0, 5)}
                  total={5}
                  color="bg-blue-500"
                />
                <ProgressItem
                  label="Kata (Level 6-10)"
                  current={Math.max(
                    0,
                    Math.min((dashboardData?.highest_level || 0) - 5, 5)
                  )}
                  total={5}
                  color="bg-green-500"
                />
                <ProgressItem
                  label="Kalimat (Level 11-15)"
                  current={Math.max(
                    0,
                    Math.min((dashboardData?.highest_level || 0) - 10, 5)
                  )}
                  total={5}
                  color="bg-yellow-500"
                />
                <ProgressItem
                  label="Cerita (Level 16-20)"
                  current={Math.max(
                    0,
                    Math.min((dashboardData?.highest_level || 0) - 15, 5)
                  )}
                  total={5}
                  color="bg-purple-500"
                />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button
                  onClick={() => navigate("/games")}
                  className="w-full btn btn-primary flex items-center justify-center gap-2"
                >
                  <Gamepad2 size={18} />
                  Mulai Bermain
                </button>
                <button
                  onClick={() => navigate("/learning")}
                  className="w-full btn btn-secondary flex items-center justify-center gap-2"
                >
                  <BookOpen size={18} />
                  Lihat Materi
                </button>
                <button
                  onClick={() => navigate("/profile")}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
                >
                  <Award size={18} />
                  Profil Saya
                </button>
              </div>
            </div>
          </div>

          {/* Achievement & Time Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Clock className="text-blue-500" />
                Waktu Belajar
              </h2>
              <div className="text-center py-8">
                <div className="text-5xl font-bold text-gray-900 mb-2">
                  {formatTime(dashboardData?.total_time || 0)}
                </div>
                <p className="text-gray-600">Total waktu belajar</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Target className="text-green-500" />
                Akurasi
              </h2>
              <div className="text-center py-8">
                <div className="text-5xl font-bold text-gray-900 mb-2">
                  {Math.round(dashboardData?.accuracy_rate || 0)}%
                </div>
                <p className="text-gray-600">Tingkat keakuratan</p>
              </div>
            </div>
          </div>

          {/* Motivational Section */}
          <div className="bg-gradient-to-r from-orange-100 to-blue-100 rounded-xl shadow-md p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {dashboardData?.highest_level === 20
                ? "🎉 Selamat! Anda telah menyelesaikan semua level!"
                : `🚀 Level ${
                    (dashboardData?.highest_level || 0) + 1
                  } menanti Anda!`}
            </h2>
            <p className="text-gray-700 mb-6">
              {dashboardData?.highest_level === 20
                ? "Terus berlatih dan kuasai Aksara Sunda dengan sempurna!"
                : "Terus belajar dan raih level tertinggi dalam pembelajaran Aksara Sunda!"}
            </p>
            <button
              onClick={() => navigate("/games")}
              className="btn btn-primary text-lg px-8 py-3"
            >
              {dashboardData?.highest_level === 20
                ? "Ulangi Level"
                : "Lanjut Belajar"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function StatsCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-md p-6"
    >
      <div className="flex items-center gap-4">
        <div className={`bg-gradient-to-br ${color} p-3 rounded-lg text-white`}>
          {icon}
        </div>
        <div>
          <p className="text-gray-600 text-sm">{label}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </motion.div>
  );
}

function ProgressItem({
  label,
  current,
  total,
  color,
}: {
  label: string;
  current: number;
  total: number;
  color: string;
}) {
  const percentage = (current / total) * 100;

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-gray-700">{label}</span>
        <span className="text-sm text-gray-600">
          {current}/{total}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div
          className={`${color} h-3 rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
