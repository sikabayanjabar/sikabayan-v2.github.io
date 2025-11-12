import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import api from "@/lib/api";

export interface GameResult {
  score: number;
  timeSpent: number;
  isCompleted: boolean;
  correctAnswers: number;
  wrongAnswers: number;
}

export interface GameComponentProps {
  level: number;
  gameType: "huruf" | "kata" | "kalimat" | "cerita";
  onComplete?: (result: GameResult) => void;
}

export function useGameProgress(level: number, gameType: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [startTime] = useState(Date.now());
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const saveProgress = async (result: GameResult) => {
    if (!user) {
      console.error("User not authenticated");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const timeSpent = Math.floor((Date.now() - startTime) / 1000);

      const response = await api.post("/games/progress", {
        level,
        game_type: gameType,
        score: result.score,
        time_spent: timeSpent,
        is_completed: result.isCompleted,
        detailed_stats: {
          correct: result.correctAnswers,
          wrong: result.wrongAnswers,
          accuracy:
            (result.correctAnswers /
              (result.correctAnswers + result.wrongAnswers)) *
            100,
        },
      });

      if (response.data) {
        return response.data;
      }
    } catch (err: any) {
      console.error("Failed to save progress:", err);
      setError(err.response?.data?.message || "Failed to save progress");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const completeGame = async (result: GameResult) => {
    try {
      await saveProgress(result);
      // Navigate to result page or next level
      navigate(
        `/games/result?level=${level}&type=${gameType}&score=${result.score}`
      );
    } catch (err) {
      console.error("Failed to complete game:", err);
    }
  };

  return {
    saveProgress,
    completeGame,
    loading,
    error,
  };
}

export default useGameProgress;
