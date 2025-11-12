import { useState, useEffect } from "react";
import {
  Mail,
  Calendar,
  Trophy,
  Target,
  Star,
  Award,
  Edit2,
  Save,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { useAuthStore } from "@/store/authStore";
import Sidebar from "@/components/Sidebar";

interface UserStats {
  levels_played: number;
  levels_completed: number;
  average_score: number;
  highest_level: number;
  total_time: number;
  accuracy_rate: number;
}

export default function ProfilePage() {
  const { user, setUser } = useAuthStore();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserStats();
  }, []);

  const fetchUserStats = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        "http://127.0.0.1:8000/api/progress/dashboard",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setStats(response.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        "http://127.0.0.1:8000/api/auth/user",
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUser(response.data);
      setEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
    });
    setEditing(false);
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours} jam ${minutes} menit`;
    return `${minutes} menit`;
  };

  const getCompletionRate = () => {
    if (!stats) return 0;
    return Math.round((stats.levels_completed / 20) * 100);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Sidebar />
      <div className="min-h-screen bg-gray-50 py-8 md:ml-64 p-2 md:p-0">
        <div className="container mx-auto px-4">
          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-4 md:p-8 mb-4 md:mb-6"
          >
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
              {/* Avatar */}
              <div className="relative">
                <div className="w-20 h-20 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-orange-500 to-blue-500 flex items-center justify-center text-white text-4xl md:text-5xl font-bold">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div className="absolute bottom-0 right-0 bg-green-500 w-6 h-6 md:w-8 md:h-8 rounded-full border-4 border-white"></div>
              </div>

              {/* User Info */}
              <div className="flex-1 text-center md:text-left">
                {editing ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Nama"
                    />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Email"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={handleSave}
                        className="btn btn-primary flex items-center gap-2"
                      >
                        <Save size={18} />
                        Simpan
                      </button>
                      <button
                        onClick={handleCancel}
                        className="btn btn-secondary flex items-center gap-2"
                      >
                        <X size={18} />
                        Batal
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                      {user?.name}
                    </h1>
                    <div className="flex flex-col md:flex-row items-center gap-4 text-gray-600 mb-4">
                      <div className="flex items-center gap-2">
                        <Mail size={18} />
                        <span>{user?.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={18} />
                        <span>
                          Bergabung{" "}
                          {user?.created_at
                            ? new Date(user.created_at).toLocaleDateString(
                                "id-ID",
                                { year: "numeric", month: "long" }
                              )
                            : ""}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-center md:justify-start w-full">
                      <button
                        onClick={() => setEditing(true)}
                        className="btn btn-secondary flex items-center gap-2"
                      >
                        <Edit2 size={18} />
                        Edit Profil
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Level Badge */}
              <div className="text-center">
                <div className="bg-gradient-to-br from-yellow-400 to-orange-500 text-white p-6 rounded-xl shadow-lg">
                  <Trophy size={32} className="mx-auto mb-2" />
                  <div className="text-3xl font-bold">
                    Level {stats?.highest_level || 0}
                  </div>
                  <div className="text-sm opacity-90">Tertinggi</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <StatCard
              icon={<Trophy />}
              label="Level Selesai"
              value={`${stats?.levels_completed || 0}/20`}
              color="from-green-500 to-green-600"
            />
            <StatCard
              icon={<Star />}
              label="Rata-rata Skor"
              value={Math.round(stats?.average_score || 0).toString()}
              color="from-yellow-500 to-yellow-600"
            />
            <StatCard
              icon={<Target />}
              label="Akurasi"
              value={`${Math.round(stats?.accuracy_rate || 0)}%`}
              color="from-blue-500 to-blue-600"
            />
            <StatCard
              icon={<Award />}
              label="Waktu Belajar"
              value={formatTime(stats?.total_time || 0)}
              color="from-purple-500 to-purple-600"
            />
          </div>

          {/* Progress & Achievements */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Progress Overview */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Trophy className="text-orange-500" />
                Progress Pembelajaran
              </h2>
              <div className="space-y-6">
                <div className="text-center py-6">
                  <div className="relative inline-flex items-center justify-center">
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        className="text-gray-200"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 56}`}
                        strokeDashoffset={`${
                          2 * Math.PI * 56 * (1 - getCompletionRate() / 100)
                        }`}
                        className="text-orange-500 transition-all duration-1000"
                      />
                    </svg>
                    <div className="absolute text-center">
                      <div className="text-3xl font-bold text-gray-900">
                        {getCompletionRate()}%
                      </div>
                      <div className="text-sm text-gray-600">Selesai</div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <ProgressBar
                    label="Huruf"
                    current={Math.min(stats?.highest_level || 0, 5)}
                    total={5}
                    color="bg-blue-500"
                  />
                  <ProgressBar
                    label="Kata"
                    current={Math.max(
                      0,
                      Math.min((stats?.highest_level || 0) - 5, 5)
                    )}
                    total={5}
                    color="bg-green-500"
                  />
                  <ProgressBar
                    label="Kalimat"
                    current={Math.max(
                      0,
                      Math.min((stats?.highest_level || 0) - 10, 5)
                    )}
                    total={5}
                    color="bg-yellow-500"
                  />
                  <ProgressBar
                    label="Cerita"
                    current={Math.max(
                      0,
                      Math.min((stats?.highest_level || 0) - 15, 5)
                    )}
                    total={5}
                    color="bg-purple-500"
                  />
                </div>
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Award className="text-orange-500" />
                Pencapaian
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <AchievementBadge
                  icon="🎯"
                  title="Pemula"
                  description="Selesaikan level 1"
                  earned={(stats?.highest_level || 0) >= 1}
                />
                <AchievementBadge
                  icon="📚"
                  title="Pelajar"
                  description="Selesaikan 5 level"
                  earned={(stats?.levels_completed || 0) >= 5}
                />
                <AchievementBadge
                  icon="⭐"
                  title="Bintang"
                  description="Skor rata-rata 80+"
                  earned={(stats?.average_score || 0) >= 80}
                />
                <AchievementBadge
                  icon="🏆"
                  title="Juara"
                  description="Selesaikan 10 level"
                  earned={(stats?.levels_completed || 0) >= 10}
                />
                <AchievementBadge
                  icon="👑"
                  title="Master"
                  description="Selesaikan 15 level"
                  earned={(stats?.levels_completed || 0) >= 15}
                />
                <AchievementBadge
                  icon="💎"
                  title="Legenda"
                  description="Selesaikan semua level"
                  earned={(stats?.levels_completed || 0) >= 20}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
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
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </motion.div>
  );
}

function ProgressBar({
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
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`${color} h-2 rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function AchievementBadge({
  icon,
  title,
  description,
  earned,
}: {
  icon: string;
  title: string;
  description: string;
  earned: boolean;
}) {
  return (
    <div
      className={`p-4 rounded-lg text-center transition ${
        earned
          ? "bg-gradient-to-br from-yellow-100 to-orange-100 border-2 border-yellow-400"
          : "bg-gray-100 opacity-50"
      }`}
    >
      <div className="text-4xl mb-2">{icon}</div>
      <div className="font-bold text-gray-900 text-sm">{title}</div>
      <div className="text-xs text-gray-600 mt-1">{description}</div>
      {earned && (
        <div className="text-xs text-green-600 font-semibold mt-2">
          ✓ Tercapai
        </div>
      )}
    </div>
  );
}
