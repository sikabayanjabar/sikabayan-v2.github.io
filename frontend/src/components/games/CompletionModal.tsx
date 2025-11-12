import { useNavigate } from "react-router-dom";

interface CompletionModalProps {
  isOpen: boolean;
  score: number;
  maxScore: number;
  timeSpent: number;
  correctAnswers: number;
  wrongAnswers: number;
  level: number;
  onNextLevel?: () => void;
  onRetry?: () => void;
  onBackToGames?: () => void;
}

export default function CompletionModal({
  isOpen,
  score,
  maxScore,
  timeSpent,
  correctAnswers,
  wrongAnswers,
  level,
  onRetry,
  onBackToGames,
}: CompletionModalProps) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const percentage = Math.round((score / maxScore) * 100);
  const stars =
    percentage >= 90 ? 3 : percentage >= 70 ? 2 : percentage >= 50 ? 1 : 0;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const handleNextLevel = () => {
    const levelRoutes: Record<number, string> = {
      1: "/play/level-2-huruf",
      2: "/play/level-3-huruf",
      3: "/play/level-4-huruf",
      4: "/play/level-5-huruf",
      5: "/play/level-6-kata",
      6: "/play/level-7-kata",
      7: "/play/level-8-kata",
      8: "/play/level-9-kata",
      9: "/play/level-10-kata",
      10: "/play/level-11-kalimat",
      11: "/play/level-12-kalimat",
      12: "/play/level-13-kalimat",
      13: "/play/level-14-kalimat",
      14: "/play/level-15-kalimat",
      15: "/play/level-16-cerita",
      16: "/play/level-17-cerita",
      17: "/play/level-18-cerita",
      18: "/play/level-19-cerita",
      19: "/play/level-20-cerita",
    };
    const nextRoute = levelRoutes[level];
    if (nextRoute) {
      navigate(nextRoute);
    } else {
      navigate("/games");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 animate-scale-in">
        {/* Stars */}
        <div className="flex justify-center gap-4 mb-6">
          {[1, 2, 3].map((star) => (
            <svg
              key={star}
              className={`w-16 h-16 ${
                star <= stars ? "text-yellow-400" : "text-gray-300"
              } animate-bounce`}
              style={{ animationDelay: `${star * 100}ms` }}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-2">
          {stars === 3
            ? "Luar Biasa!"
            : stars === 2
            ? "Bagus Sekali!"
            : stars === 1
            ? "Cukup Baik!"
            : "Coba Lagi!"}
        </h2>
        <p className="text-center text-gray-600 mb-6">Level {level} Selesai</p>

        {/* Stats */}
        <div className="space-y-4 mb-8">
          <div className="flex justify-between items-center p-4 bg-orange-50 rounded-lg">
            <span className="text-gray-700">Skor</span>
            <span className="text-2xl font-bold text-orange-600">
              {score} / {maxScore}
            </span>
          </div>

          <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
            <span className="text-gray-700">Waktu</span>
            <span className="text-xl font-bold text-blue-600">
              {formatTime(timeSpent)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-green-50 rounded-lg text-center">
              <p className="text-sm text-gray-600">Benar</p>
              <p className="text-2xl font-bold text-green-600">
                {correctAnswers}
              </p>
            </div>
            <div className="p-4 bg-red-50 rounded-lg text-center">
              <p className="text-sm text-gray-600">Salah</p>
              <p className="text-2xl font-bold text-red-600">{wrongAnswers}</p>
            </div>
          </div>

          <div className="p-4 bg-purple-50 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Akurasi</span>
              <span className="text-lg font-bold text-purple-600">
                {percentage}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-purple-600 h-3 rounded-full transition-all duration-1000"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          {onRetry && (
            <button
              onClick={onRetry}
              className="flex-1 px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition"
            >
              Ulangi
            </button>
          )}

          {level < 20 && stars >= 1 ? (
            <button
              onClick={handleNextLevel}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-orange-500 to-blue-500 hover:from-orange-600 hover:to-blue-600 text-white font-semibold rounded-lg transition shadow-lg"
            >
              Level Selanjutnya
            </button>
          ) : (
            <button
              onClick={() => navigate("/games")}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-orange-500 to-blue-500 hover:from-orange-600 hover:to-blue-600 text-white font-semibold rounded-lg transition shadow-lg"
            >
              Kembali ke Menu
            </button>
          )}
          {onBackToGames && (
            <button
              onClick={onBackToGames}
              className="flex-1 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition"
            >
              Kembali ke Games
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
