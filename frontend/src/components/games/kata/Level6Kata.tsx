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

export default function Level6Kata() {
  const { completeGame } = useGameProgress(6, "kata");

  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [showCompletion, setShowCompletion] = useState(false);
  const [selectedWord, setSelectedWord] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Suara
  const playSelectSound = () => {
    const audio = new Audio("/assets/audio/select.wav");
    audio.play().catch(() => {});
  };
  // Duplicate playCorrectSound and playWrongSound removed
  const playSelesaiSound = () => {
    const audio = new Audio("/assets/audio/success.wav");
    audio.play().catch(() => {});
  };

  const [words, setWords] = useState<WordItem[]>([
    {
      id: 1,
      word: "Imah",
      aksara: "ᮄᮙᮂ",
      image: "/assets/images/games/imah.png",
      matched: false,
    },
    {
      id: 2,
      word: "Mobil",
      aksara: "ᮙᮧᮘᮤᮜ᮪",
      image: "/assets/images/games/mobil.png",
      matched: false,
    },
    {
      id: 3,
      word: "Buku",
      aksara: "ᮘᮥᮊᮥ",
      image: "/assets/images/games/buku.png",
      matched: false,
    },
    {
      id: 4,
      word: "Buah",
      aksara: "ᮘᮥᮃᮂ",
      image: "/assets/images/games/buah.png",
      matched: false,
    },
  ]);

  const maxScore = words.length * 100;

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleWordClick = (wordId: number) => {
    if (words.find((w) => w.id === wordId)?.matched) return;
    setSelectedWord(wordId);
    playSelectSound();
  };

  const handleImageClick = (imageId: number) => {
    if (!selectedWord) {
      setFeedback("Pilih kata terlebih dahulu!");
      playSelectSound();
      setTimeout(() => setFeedback(null), 2000);
      return;
    }

    const word = words.find((w) => w.id === selectedWord);
    if (!word) return;

    if (selectedWord === imageId) {
      // Correct match
      setWords((prev) =>
        prev.map((w) => (w.id === selectedWord ? { ...w, matched: true } : w))
      );
      setScore((prev) => prev + 100);
      setCorrectAnswers((prev) => prev + 1);
      setFeedback("✓ Benar!");
      playCorrectSound();

      setTimeout(() => {
        setFeedback(null);
        setSelectedWord(null);

        // Check if all matched
        const allMatched =
          words.filter((w) => w.id !== selectedWord).every((w) => w.matched) &&
          words.find((w) => w.id === selectedWord)?.matched !== false;
        if (allMatched || correctAnswers + 1 === words.length) {
          setTimeout(() => handleComplete(), 1000);
        }
      }, 1500);
    } else {
      // Wrong match
      setWrongAnswers((prev) => prev + 1);
      setFeedback("✗ Salah! Coba lagi");
      playWrongSound();

      setTimeout(() => {
        setFeedback(null);
        setSelectedWord(null);
      }, 1500);
    }
  };

  const playCorrectSound = () => {
    const audio = new Audio("/assets/audio/correct.wav");
    audio.play().catch(() => {});
  };

  const playWrongSound = () => {
    const audio = new Audio("/assets/audio/wrong.wav");
    audio.play().catch(() => {});
  };

  const handleComplete = async () => {
    playSelesaiSound();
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
        title="Cocokkan Kata dengan Gambar"
        level={6}
        score={score}
        timeElapsed={timeElapsed}
      >
        <div className="max-w-6xl mx-auto">
          {/* Progress */}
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

          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              📝 Cara Main:
            </h3>
            <ol className="list-decimal list-inside text-blue-800 space-y-1">
              <li>Klik kata di kolom kiri</li>
              <li>Klik gambar yang sesuai di kolom kanan</li>
              <li>Cocokkan semua kata dengan gambar yang benar</li>
            </ol>
          </div>

          {/* Game Area */}
          <div className="grid grid-cols-2 gap-8">
            {/* Words Column */}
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

            {/* Images Column */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Gambar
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

          {/* Feedback */}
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
        level={6}
        onRetry={handleRetry}
      />
    </>
  );
}
