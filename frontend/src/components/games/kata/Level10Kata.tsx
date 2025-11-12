import { useState, useEffect } from "react";
import GameLayout from "../GameLayout";
import CompletionModal from "../CompletionModal";
import useGameProgress from "../useGameProgress";

interface WordItem {
  id: number;
  word: string;
  aksara: string;
  image: string;
  matched: boolean;
}

export default function Level10Kata() {
  const { completeGame } = useGameProgress(10, "kata");

  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [showCompletion, setShowCompletion] = useState(false);
  const [selectedWord, setSelectedWord] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [words, setWords] = useState<WordItem[]>([
    {
      id: 1,
      word: "Beureum",
      aksara: "ᮘᮦᮅᮛᮦᮙ᮪",
      image: "/assets/images/beureum.png",
      matched: false,
    },
    {
      id: 2,
      word: "Koneng",
      aksara: "ᮊᮧᮔᮦᮀ",
      image: "/assets/images/koneng.png",
      matched: false,
    },
    {
      id: 3,
      word: "Héjo",
      aksara: "ᮠᮦᮏᮧ",
      image: "/assets/images/hejo.png",
      matched: false,
    },
    {
      id: 4,
      word: "Biru",
      aksara: "ᮘᮤᮛᮥ",
      image: "/assets/images/biru.png",
      matched: false,
    },
    {
      id: 5,
      word: "Bodas",
      aksara: "ᮘᮧᮓᮞ᮪",
      image: "/assets/images/bodas.png",
      matched: false,
    },
    {
      id: 6,
      word: "Hideung",
      aksara: "ᮠᮤᮓᮦᮀ",
      image: "/assets/images/hideung.png",
      matched: false,
    },
  ]);

  const maxScore = words.length * 100;

  useEffect(() => {
    const timer = setInterval(() => setTimeElapsed((prev) => prev + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleWordClick = (wordId: number) => {
    if (words.find((w) => w.id === wordId)?.matched) return;
    setSelectedWord(wordId);
  };

  const handleImageClick = (imageId: number) => {
    if (!selectedWord) {
      setFeedback("Pilih kata terlebih dahulu!");
      setTimeout(() => setFeedback(null), 2000);
      return;
    }

    if (selectedWord === imageId) {
      setWords((prev) =>
        prev.map((w) => (w.id === selectedWord ? { ...w, matched: true } : w))
      );
      setScore((prev) => prev + 100);
      setCorrectAnswers((prev) => prev + 1);
      setFeedback("✓ Benar!");
      new Audio("/assets/audio/correct.mp3").play().catch(() => {});

      setTimeout(() => {
        setFeedback(null);
        setSelectedWord(null);
        if (correctAnswers + 1 === words.length) {
          setTimeout(() => handleComplete(), 1000);
        }
      }, 1500);
    } else {
      setWrongAnswers((prev) => prev + 1);
      setFeedback("✗ Salah! Coba lagi");
      new Audio("/assets/audio/wrong.mp3").play().catch(() => {});
      setTimeout(() => {
        setFeedback(null);
        setSelectedWord(null);
      }, 1500);
    }
  };

  const handleComplete = async () => {
    await completeGame({
      score,
      timeSpent: timeElapsed,
      isCompleted: true,
      correctAnswers,
      wrongAnswers,
    });
    setShowCompletion(true);
  };

  const handleRetry = () => {
    setScore(0);
    setCorrectAnswers(0);
    setWrongAnswers(0);
    setTimeElapsed(0);
    setShowCompletion(false);
    setSelectedWord(null);
    setFeedback(null);
    setWords((prev) => prev.map((w) => ({ ...w, matched: false })));
  };

  const unmatchedWords = words.filter((w) => !w.matched);
  const progress = Math.round((correctAnswers / words.length) * 100);

  return (
    <>
      <GameLayout
        title="Warna-warni"
        level={10}
        score={score}
        timeElapsed={timeElapsed}
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">
                Cocokkan: {correctAnswers} / {words.length}
              </span>
              <span className="text-sm text-gray-600">{progress}% Selesai</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-orange-500 to-blue-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              🎨 Tema: Warna
            </h3>
            <p className="text-blue-800">
              Cocokkan nama warna dalam bahasa Sunda!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Kata-kata
              </h3>
              {unmatchedWords.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleWordClick(item.id)}
                  className={`w-full p-6 rounded-xl transition-all transform hover:scale-105 ${
                    selectedWord === item.id
                      ? "bg-blue-500 text-white shadow-lg scale-105"
                      : "bg-white text-gray-800 hover:bg-blue-50 shadow-md"
                  }`}
                >
                  <div className="text-3xl font-bold mb-2">{item.aksara}</div>
                  <div className="text-xl">{item.word}</div>
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Warna
              </h3>
              {words.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleImageClick(item.id)}
                  disabled={item.matched}
                  className={`w-full p-6 rounded-xl transition-all transform hover:scale-105 ${
                    item.matched
                      ? "bg-green-100 border-2 border-green-500 opacity-50"
                      : "bg-white hover:bg-gray-50 shadow-md border-2 border-gray-200"
                  }`}
                >
                  <div className="flex items-center justify-center h-32 mb-2">
                    <img
                      src={item.image}
                      alt={item.word}
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://via.placeholder.com/150?text=" + item.word;
                      }}
                    />
                  </div>
                  {item.matched && (
                    <div className="text-green-600 font-bold">✓ Cocok!</div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {feedback && (
            <div
              className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 px-8 py-4 rounded-xl shadow-lg text-xl font-bold animate-fade-in ${
                feedback.includes("Benar")
                  ? "bg-green-500 text-white"
                  : feedback.includes("Salah")
                  ? "bg-red-500 text-white"
                  : "bg-yellow-500 text-white"
              }`}
            >
              {feedback}
            </div>
          )}
        </div>
      </GameLayout>

      <CompletionModal
        isOpen={showCompletion}
        score={score}
        maxScore={maxScore}
        timeSpent={timeElapsed}
        correctAnswers={correctAnswers}
        wrongAnswers={wrongAnswers}
        level={10}
        onRetry={handleRetry}
      />
    </>
  );
}
