import { ReactNode } from "react";
import { useNavigate } from "react-router-dom";

interface GameLayoutProps {
  title: string;
  level: number;
  score: number;
  timeElapsed: number;
  children: ReactNode;
  onExit?: () => void;
}

export default function GameLayout({
  title,
  level,
  score,
  timeElapsed,
  children,
  onExit,
}: GameLayoutProps) {
  const navigate = useNavigate();

  const handleExit = () => {
    if (onExit) {
      onExit();
    } else {
      navigate("/games");
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={handleExit}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Keluar
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-800">{title}</h1>
                <p className="text-sm text-gray-600">Level {level}</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              {/* Score */}
              <div className="text-center">
                <p className="text-sm text-gray-600">Skor</p>
                <p className="text-2xl font-bold text-orange-600">{score}</p>
              </div>

              {/* Time */}
              <div className="text-center">
                <p className="text-sm text-gray-600">Waktu</p>
                <p className="text-2xl font-bold text-blue-600">
                  {formatTime(timeElapsed)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Game Content */}
      <div className="container mx-auto px-4 py-8">{children}</div>
    </div>
  );
}
