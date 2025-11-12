import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Play,
  Trophy,
  Star,
  Target,
  Filter,
} from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { useAuthStore } from "@/store/authStore";
import Sidebar from "@/components/Sidebar";

export default function GamesPage() {
  // Ambil skor terakhir Level 1 dari localStorage
  // State to store last score per level from backend
  const [lastScores, setLastScores] = useState<{
    [level: number]: number | null;
  }>({});
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuthStore();
  const [selectedType, setSelectedType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || ""
  );
  const [statistics, setStatistics] = useState({
    totalPlayed: 0,
    completed: 0,
    averageScore: 0,
    highestLevel: 0,
  });

  useEffect(() => {
    if (user) {
      fetchStatistics();
    }
  }, [user]);

  useEffect(() => {
    // Update search query when URL changes
    const query = searchParams.get("search");
    if (query) {
      setSearchQuery(query);
    }
  }, [searchParams]);

  const fetchStatistics = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        "http://127.0.0.1:8000/api/progress/dashboard",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const resData = response.data?.data || {};
      // Use keys from backend response
      setStatistics({
        totalPlayed: resData.stats?.total_games_played || 0,
        completed: resData.progress?.total_levels_completed || 0,
        averageScore: Math.round(resData.stats?.average_score || 0),
        highestLevel: resData.progress?.current_level || 0,
      });

      // Get last scores per level from backend progress (assume resData.progress.levels is array)
      if (resData.progress?.levels && Array.isArray(resData.progress.levels)) {
        const scores: { [level: number]: number | null } = {};
        resData.progress.levels.forEach((lvl: any) => {
          scores[lvl.level] = lvl.score ?? null;
        });
        setLastScores(scores);
      }
    } catch (error) {
      console.error("Error fetching statistics:", error);
    }
  };

  const levels = [
    // HURUF (1-5)
    {
      id: 1,
      title: "Level 1 - Huruf",
      description: "Kenali huruf aksara sunda",
      type: "huruf",
      difficulty: "Mudah",
      route: "/play/level-1-huruf",
    },
    {
      id: 2,
      title: "Level 2 - Huruf",
      description: "Kenali huruf lanjutan aksara sunda Level 2",
      type: "huruf",
      difficulty: "Mudah",
      route: "/play/level-2-huruf",
    },
    {
      id: 3,
      title: "Level 3 - Huruf",
      description: "Kenali huruf lanjutan aksara sunda Level 3",
      type: "huruf",
      difficulty: "Mudah",
      route: "/play/level-3-huruf",
    },
    {
      id: 4,
      title: "Level 4 - Angka",
      description: "Kenali angka dalam aksara sunda",
      type: "huruf",
      difficulty: "Mudah",
      route: "/play/level-4-huruf",
    },
    {
      id: 5,
      title: "Level 5 - Kata dan kalimat",
      description: "Kenali kata dalam aksara sunda",
      type: "huruf",
      difficulty: "Mudah",
      route: "/play/level-5-huruf",
    },
    // KATA (6-10)
    {
      id: 6,
      title: "Level 6 - Kata Rumah & Benda",
      description: "Cocokkan kata dengan gambar",
      type: "kata",
      difficulty: "Mudah",
      route: "/play/level-6-kata",
    },
    {
      id: 7,
      title: "Level 7 - Kata Hewan",
      description: "Nama-nama hewan Sunda",
      type: "kata",
      difficulty: "Mudah",
      route: "/play/level-7-kata",
    },
    {
      id: 8,
      title: "Level 8 - Kata Perabotan",
      description: "Perabotan rumah tangga",
      type: "kata",
      difficulty: "Sedang",
      route: "/play/level-8-kata",
    },
    {
      id: 9,
      title: "Level 9 - Kata Buah-buahan",
      description: "Nama buah-buahan Sunda",
      type: "kata",
      difficulty: "Sedang",
      route: "/play/level-9-kata",
    },
    {
      id: 10,
      title: "Level 10 - Kata Warna",
      description: "Warna dalam Sunda",
      type: "kata",
      difficulty: "Sedang",
      route: "/play/level-10-kata",
    },
    // KALIMAT (11-15)
    {
      id: 11,
      title: "Level 11 - Kalimat Sederhana",
      description: "Susun kalimat sederhana",
      type: "kalimat",
      difficulty: "Sedang",
      route: "/play/level-11-kalimat",
    },
    {
      id: 12,
      title: "Level 12 - Kalimat Kegiatan",
      description: "Kalimat kegiatan sehari-hari",
      type: "kalimat",
      difficulty: "Sedang",
      route: "/play/level-12-kalimat",
    },
    {
      id: 13,
      title: "Level 13 - Kalimat Deskriptif",
      description: "Kalimat deskriptif alam",
      type: "kalimat",
      difficulty: "Sedang",
      route: "/play/level-13-kalimat",
    },
    {
      id: 14,
      title: "Level 14 - Kalimat Kompleks",
      description: "Kalimat sebab-akibat",
      type: "kalimat",
      difficulty: "Sulit",
      route: "/play/level-14-kalimat",
    },
    {
      id: 15,
      title: "Level 15 - Kalimat Majemuk",
      description: "Kalimat dengan kata penghubung",
      type: "kalimat",
      difficulty: "Sulit",
      route: "/play/level-15-kalimat",
    },
    // CERITA (16-20)
    {
      id: 16,
      title: "Level 16 - Cerita Si Kabayan",
      description: "Cerita Si Kabayan di Pasar",
      type: "cerita",
      difficulty: "Sulit",
      route: "/play/level-16-cerita",
    },
    {
      id: 17,
      title: "Level 17 - Imah Sundaan",
      description: "Arsitektur tradisional",
      type: "cerita",
      difficulty: "Sulit",
      route: "/play/level-17-cerita",
    },
    {
      id: 18,
      title: "Level 18 - Legenda Tangkuban Parahu",
      description: "Legenda Sangkuriang",
      type: "cerita",
      difficulty: "Sulit",
      route: "/play/level-18-cerita",
    },
    {
      id: 19,
      title: "Level 19 - Dialog Sehari-hari",
      description: "Percakapan Sunda",
      type: "cerita",
      difficulty: "Sulit",
      route: "/play/level-19-cerita",
    },
    {
      id: 20,
      title: "Level 20 - Warisan Budaya",
      description: "🏆 Ujian Akhir",
      type: "cerita",
      difficulty: "Sangat Sulit",
      route: "/play/level-20-cerita",
      isFinal: true,
    },
  ];

  const filteredLevels = levels.filter((level) => {
    // Filter by type
    const matchesType = selectedType === "all" || level.type === selectedType;

    // Filter by search query
    const matchesSearch =
      searchQuery === "" ||
      level.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      level.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      level.type.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesType && matchesSearch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Mudah":
        return "text-green-600 bg-green-100";
      case "Sedang":
        return "text-yellow-600 bg-yellow-100";
      case "Sulit":
        return "text-orange-600 bg-orange-100";
      case "Sangat Sulit":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "huruf":
        return "🔤";
      case "kata":
        return "💬";
      case "kalimat":
        return "📝";
      case "cerita":
        return "📖";
      default:
        return "🎮";
    }
  };

  return (
    <>
      <Sidebar />
      <div className="min-h-screen bg-gray-50 md:ml-64 p-2 md:p-0">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-blue-500 text-white py-12">
          <div className="container mx-auto px-2 md:px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="text-4xl font-bold mb-4">
                🎮 Games Edukasi Aksara Sunda
              </h1>
              <p className="text-xl opacity-90">
                Belajar sambil bermain, 20 level menanti Anda!
              </p>
            </motion.div>
          </div>
        </div>

        {/* Statistics */}
        {user && (
          <div className="container mx-auto px-4 -mt-8 mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard
                icon={<Play />}
                label="Total Dimainkan"
                value={statistics.totalPlayed}
                color="bg-blue-500"
              />
              <StatCard
                icon={<Trophy />}
                label="Diselesaikan"
                value={statistics.completed}
                color="bg-green-500"
              />
              <StatCard
                icon={<Star />}
                label="Rata-rata Skor"
                value={statistics.averageScore}
                color="bg-yellow-500"
              />
              <StatCard
                icon={<Target />}
                label="Level Tertinggi"
                value={statistics.highestLevel}
                color="bg-purple-500"
              />
            </div>
          </div>
        )}

        {/* Filter */}
        <div className="container mx-auto px-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-2 md:p-4 flex items-center gap-2 md:gap-4 flex-wrap">
            <Filter className="text-gray-400" size={20} />
            <span className="font-semibold text-gray-700">Filter:</span>
            <button
              onClick={() => setSelectedType("all")}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedType === "all"
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Semua Level
            </button>
            <button
              onClick={() => setSelectedType("huruf")}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedType === "huruf"
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              🔤 Huruf
            </button>
            <button
              onClick={() => setSelectedType("kata")}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedType === "kata"
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              💬 Kata
            </button>
            <button
              onClick={() => setSelectedType("kalimat")}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedType === "kalimat"
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              📝 Kalimat
            </button>
            <button
              onClick={() => setSelectedType("cerita")}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedType === "cerita"
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              📖 Cerita
            </button>
          </div>
        </div>

        {/* Levels Grid */}
        <div className="container mx-auto px-4 pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {filteredLevels.map((level, index) => (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden ${
                  level.isFinal ? "border-4 border-yellow-400" : ""
                }`}
              >
                <div
                  className={`p-4 ${
                    level.isFinal
                      ? "bg-gradient-to-r from-yellow-400 to-orange-400"
                      : "bg-gradient-to-r from-orange-400 to-blue-400"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{getTypeIcon(level.type)}</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(
                        level.difficulty
                      )}`}
                    >
                      {level.difficulty}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-2 text-gray-900">
                    {level.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {level.description}
                  </p>
                  {/* Tampilkan skor terakhir hanya untuk Level 1 */}
                  {lastScores[level.id] != null && (
                    <div className="mb-2 text-sm text-orange-700 font-semibold bg-orange-50 rounded px-3 py-1 inline-block">
                      Skor Terakhir: {lastScores[level.id]}
                    </div>
                  )}
                  <button
                    onClick={() => navigate(level.route)}
                    className="w-full btn btn-primary flex items-center justify-center gap-2"
                  >
                    <Play size={18} />
                    Mainkan
                  </button>
                </div>
              </motion.div>
            ))}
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
  value: number;
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex items-center gap-4">
      <div className={`${color} p-3 rounded-lg text-white`}>{icon}</div>
      <div>
        <p className="text-gray-600 text-sm">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}
