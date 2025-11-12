import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import axios from "axios";

interface DashboardStats {
  users: {
    total: number;
    new_this_week: number;
    by_role: Record<string, number>;
  };
  contents: {
    total: number;
    by_type: Record<string, number>;
  };
  media: {
    total: number;
    total_size_mb: number;
    by_type: Record<string, number>;
  };
  games: {
    total_plays: number;
    completed: number;
    average_score: number;
    completion_rate: number;
  };
  popular_levels: Array<{ level: number; plays: number }>;
  level_statistics: Array<{
    level: number;
    total_plays: number;
    completed: number;
    completion_rate: number;
  }>;
}

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        "http://127.0.0.1:8000/api/admin/dashboard",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setStats(response.data);
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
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

  if (!stats) {
    return (
      <div className="text-center py-12">Failed to load dashboard data</div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Wilujeng sumping, {user?.name}!</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Users</p>
              <p className="text-3xl font-bold mt-2">{stats.users.total}</p>
              <p className="text-blue-100 text-xs mt-1">
                +{stats.users.new_this_week} this week
              </p>
            </div>
            <div className="text-5xl opacity-20">👥</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">
                Total Contents
              </p>
              <p className="text-3xl font-bold mt-2">{stats.contents.total}</p>
              <p className="text-green-100 text-xs mt-1">Learning materials</p>
            </div>
            <div className="text-5xl opacity-20">📚</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">Total Media</p>
              <p className="text-3xl font-bold mt-2">{stats.media.total}</p>
              <p className="text-purple-100 text-xs mt-1">
                {stats.media.total_size_mb} MB
              </p>
            </div>
            <div className="text-5xl opacity-20">🎬</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-medium">
                Games Played
              </p>
              <p className="text-3xl font-bold mt-2">
                {stats.games.total_plays}
              </p>
              <p className="text-orange-100 text-xs mt-1">
                {stats.games.completion_rate}% completed
              </p>
            </div>
            <div className="text-5xl opacity-20">🎮</div>
          </div>
        </div>
      </div>

      {/* Users by Role */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Users by Role
          </h2>
          <div className="space-y-3">
            {Object.entries(stats.users.by_role).map(([role, count]) => (
              <div key={role} className="flex items-center justify-between">
                <span className="text-gray-700 capitalize font-medium">
                  {role}
                </span>
                <span className="text-2xl font-bold text-gray-900">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Contents by Type
          </h2>
          <div className="space-y-3">
            {Object.entries(stats.contents.by_type).map(([type, count]) => (
              <div key={type} className="flex items-center justify-between">
                <span className="text-gray-700 capitalize font-medium">
                  {type}
                </span>
                <span className="text-2xl font-bold text-gray-900">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Popular Levels */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          🔥 Most Popular Levels
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {stats.popular_levels.map((level, index) => (
            <div
              key={level.level}
              className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-200"
            >
              <div className="text-center">
                <span className="text-3xl font-bold text-amber-600">
                  #{index + 1}
                </span>
                <p className="text-sm text-gray-600 mt-1">
                  Level {level.level}
                </p>
                <p className="text-2xl font-bold text-gray-900 mt-2">
                  {level.plays}
                </p>
                <p className="text-xs text-gray-500">plays</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Level Statistics */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          📊 Level Completion Rates
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {stats.level_statistics.map((level) => (
            <div
              key={level.level}
              className="border-2 border-gray-200 rounded-lg p-4 hover:border-orange-300 transition"
            >
              <div className="text-center">
                <p className="text-sm font-semibold text-gray-600 mb-2">
                  Level {level.level}
                </p>
                <div className="relative w-16 h-16 mx-auto mb-2">
                  <svg className="transform -rotate-90 w-16 h-16">
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="#e5e7eb"
                      strokeWidth="6"
                      fill="none"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="#f97316"
                      strokeWidth="6"
                      fill="none"
                      strokeDasharray={`${
                        (level.completion_rate / 100) * 176
                      } 176`}
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-gray-900">
                    {level.completion_rate}%
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  {level.total_plays} plays
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
