import { useState, useEffect } from "react";
import GameLayout from "../GameLayout";
import CompletionModal from "../CompletionModal";
import useGameProgress from "../useGameProgress";

interface Word {
  id: number;
  text: string;
  order: number;
}

export default function Level11Kalimat() {
  const { completeGame } = useGameProgress(11, "kalimat");

  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [showCompletion, setShowCompletion] = useState(false);
  const [currentSentence, setCurrentSentence] = useState(0);
  const [selectedWords, setSelectedWords] = useState<Word[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const sentences = [
    {
      correct: ["Abdi", "nyaah", "ka", "indung"],
      shuffled: ["nyaah", "indung", "Abdi", "ka"],
      translation: "Saya sayang kepada ibu",
    },
    {
      correct: ["Mantén", "tuang", "sangu"],
      shuffled: ["sangu", "Mantén", "tuang"],
      translation: "Silakan makan nasi",
    },
    {
      correct: ["Kuring", "resep", "maca", "buku"],
      shuffled: ["maca", "resep", "buku", "Kuring"],
      translation: "Saya suka membaca buku",
    },
  ];

  const maxScore = sentences.length * 100;
  const currentQ = sentences[currentSentence];

  useEffect(() => {
    const timer = setInterval(() => setTimeElapsed((prev) => prev + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleWordClick = (word: string, index: number) => {
    const newWord: Word = {
      id: Date.now() + index,
      text: word,
      order: selectedWords.length,
    };
    setSelectedWords([...selectedWords, newWord]);
  };

  const handleRemoveWord = (id: number) => {
    setSelectedWords(selectedWords.filter((w) => w.id !== id));
  };

  const handleCheck = () => {
    const userAnswer = selectedWords.map((w) => w.text).join(" ");
    const correctAnswer = currentQ.correct.join(" ");

    if (userAnswer === correctAnswer) {
      setScore((prev) => prev + 100);
      setCorrectAnswers((prev) => prev + 1);
      setFeedback("✓ Benar! Kalimat sempurna!");
      new Audio("/assets/audio/correct.mp3").play().catch(() => {});

      setTimeout(() => {
        setFeedback(null);
        setSelectedWords([]);
        if (currentSentence < sentences.length - 1) {
          setCurrentSentence((prev) => prev + 1);
        } else {
          handleComplete();
        }
      }, 2000);
    } else {
      setWrongAnswers((prev) => prev + 1);
      setFeedback("✗ Salah! Coba susun ulang");
      new Audio("/assets/audio/wrong.mp3").play().catch(() => {});
      setTimeout(() => setFeedback(null), 2000);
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
    setCurrentSentence(0);
    setTimeElapsed(0);
    setShowCompletion(false);
    setSelectedWords([]);
    setFeedback(null);
  };

  const availableWords = currentQ.shuffled.filter(
    (word) => !selectedWords.some((w) => w.text === word)
  );

  const progress = Math.round((currentSentence / sentences.length) * 100);

  return (
    <>
      <GameLayout
        title="Susun Kalimat Sederhana"
        level={11}
        score={score}
        timeElapsed={timeElapsed}
      >
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">
                Kalimat {currentSentence + 1} dari {sentences.length}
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
              📝 Cara Main:
            </h3>
            <ol className="list-decimal list-inside text-blue-800 space-y-1">
              <li>Susun kata-kata menjadi kalimat yang benar</li>
              <li>Klik kata untuk menambahkan ke area jawaban</li>
              <li>Klik kata di area jawaban untuk menghapus</li>
              <li>Tekan "Cek Jawaban" jika sudah yakin</li>
            </ol>
          </div>

          {/* Translation hint */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8 text-center">
            <p className="text-gray-600 mb-2">Terjemahan:</p>
            <p className="text-2xl font-bold text-gray-800">
              "{currentQ.translation}"
            </p>
          </div>

          {/* Answer Area */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-dashed border-purple-300 rounded-xl p-6 mb-8 min-h-[120px]">
            <h3 className="text-sm font-semibold text-purple-900 mb-4">
              Jawaban Anda:
            </h3>
            {selectedWords.length === 0 ? (
              <p className="text-gray-400 text-center py-8">
                Klik kata di bawah untuk menyusun kalimat
              </p>
            ) : (
              <div className="flex flex-wrap gap-3">
                {selectedWords.map((word, index) => (
                  <button
                    key={word.id}
                    onClick={() => handleRemoveWord(word.id)}
                    className="px-6 py-3 bg-purple-500 text-white rounded-lg text-xl font-semibold hover:bg-purple-600 transition shadow-md"
                  >
                    {word.text}
                    {index < selectedWords.length - 1 && (
                      <span className="ml-2 opacity-60">→</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Available Words */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Kata yang tersedia:
            </h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {availableWords.map((word, index) => (
                <button
                  key={index}
                  onClick={() => handleWordClick(word, index)}
                  className="px-8 py-4 bg-white text-gray-800 rounded-lg text-xl font-semibold hover:bg-blue-50 transition shadow-md border-2 border-gray-200 hover:border-blue-300"
                >
                  {word}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => setSelectedWords([])}
              disabled={selectedWords.length === 0}
              className="px-8 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              🔄 Reset
            </button>
            <button
              onClick={handleCheck}
              disabled={selectedWords.length !== currentQ.correct.length}
              className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold rounded-lg transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ✓ Cek Jawaban
            </button>
          </div>

          {feedback && (
            <div
              className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 px-8 py-4 rounded-xl shadow-lg text-xl font-bold animate-fade-in ${
                feedback.includes("Benar")
                  ? "bg-green-500 text-white"
                  : "bg-red-500 text-white"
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
        level={11}
        onRetry={handleRetry}
      />
    </>
  );
}
