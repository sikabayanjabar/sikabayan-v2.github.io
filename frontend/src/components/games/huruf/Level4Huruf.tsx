import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import GameLayout from "../GameLayout";
import CompletionModal from "../CompletionModal";
import useGameProgress from "../useGameProgress";

interface Answer {
  id: number;
  text: string;
  isCorrect: boolean;
}

export default function Level4Huruf() {
  // ...existing code...
  // Play audio saat masuk ke soal baru
  const playMasukSoalSound = () => {
    const audio = new Audio("/assets/audio/complete.wav");
    audio.play().catch(() => {});
  };

  // Play audio selesai (lulus/gagal)
  const playSelesaiSound = (isLulus: boolean) => {
    const audio = new Audio(
      isLulus ? "/assets/audio/success.wav" : "/assets/audio/failed.wav"
    );
    audio.play().catch(() => {});
  };

  const { saveProgress } = useGameProgress(4, "huruf");
  const navigate = useNavigate();

  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [showCompletion, setShowCompletion] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  // Play audio saat soal pertama dibuka
  useEffect(() => {
    if (currentQuestion === 0) {
      playMasukSoalSound();
    }
  }, [currentQuestion]);

  const questions = [
    {
      question: "Angka 3 dina aksara Sunda ditulis kumaha?",
      aksara: "",
      answers: [
        { id: 1, text: "ǀ᮷ǀ", isCorrect: false },
        { id: 2, text: "ǀᮑǀ", isCorrect: false },
        { id: 3, text: "ǀᮓǀ", isCorrect: true },
        { id: 4, text: "ǀ᮳ǀ", isCorrect: false },
      ],
    },
    {
      question: "Angka ǀ᮹ǀ dibaca...",
      aksara: "ǀ᮹ǀ",
      answers: [
        { id: 1, text: "8", isCorrect: false },
        { id: 2, text: "0", isCorrect: true },
        { id: 3, text: "5", isCorrect: false },
        { id: 4, text: "9", isCorrect: false },
      ],
    },
    {
      question: "Angka 5 ditulis kumaha?",
      aksara: "",
      answers: [
        { id: 1, text: "ǀ᮵ǀ", isCorrect: true },
        { id: 2, text: "ǀ᮴ǀ", isCorrect: false },
        { id: 3, text: "ǀᮕǀ", isCorrect: false },
        { id: 4, text: "ǀ᮶ǀ", isCorrect: false },
      ],
    },
    {
      question: "Angka ǀ᮷ǀ nyaéta...",
      aksara: "ǀ᮷ǀ",
      answers: [
        { id: 1, text: "8", isCorrect: false },
        { id: 2, text: "7", isCorrect: true },
        { id: 3, text: "6", isCorrect: false },
        { id: 4, text: "9", isCorrect: false },
      ],
    },
    {
      question: "Anu mana anu mangrupikeun angka 0?",
      aksara: "",
      answers: [
        { id: 1, text: "ǀ᮹ǀ", isCorrect: true },
        { id: 2, text: "ǀ᮵ǀ", isCorrect: false },
        { id: 3, text: "ǀ᮱ǀ", isCorrect: false },
        { id: 4, text: "ǀ᮰ǀ", isCorrect: false },
      ],
    },
    {
      question: "Angka 2 ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ǀ᮵ǀ", isCorrect: false },
        { id: 2, text: "ǀ᮳", isCorrect: false },
        { id: 3, text: "᮱", isCorrect: false },
        { id: 4, text: "᮲", isCorrect: true },
      ],
    },
    {
      question: "Angka ᮸ nyaéta...",
      aksara: "᮸",
      answers: [
        { id: 1, text: "8", isCorrect: true },
        { id: 2, text: "7", isCorrect: false },
        { id: 3, text: "9", isCorrect: false },
        { id: 4, text: "6", isCorrect: false },
      ],
    },
    {
      question: "Angka 4 ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ǀᮖǀ", isCorrect: false },
        { id: 2, text: "ǀ᮳ǀ", isCorrect: false },
        { id: 3, text: "ǀ᮴ǀ", isCorrect: true },
        { id: 4, text: "ǀ᮵ǀ", isCorrect: false },
      ],
    },
    {
      question: "Angka ǀ᮶ǀ nyaéta...",
      aksara: "ǀ᮶ǀ",
      answers: [
        { id: 1, text: "4", isCorrect: false },
        { id: 2, text: "6", isCorrect: true },
        { id: 3, text: "7", isCorrect: false },
        { id: 4, text: "5", isCorrect: false },
      ],
    },
    {
      question: "Angka '1' dina aksara Sunda nyaéta...",
      aksara: "",
      answers: [
        { id: 1, text: "ǀ᮲ǀ", isCorrect: true },
        { id: 2, text: "ǀᮜǀ", isCorrect: false },
        { id: 3, text: "ǀ᮳ǀ", isCorrect: false },
        { id: 4, text: "ǀ᮱ǀ", isCorrect: false },
      ],
    },
    {
      question: "Angka '15' ditulis kumaha?",
      aksara: "",
      answers: [
        { id: 1, text: "ǀ᮱᮳ǀ", isCorrect: true },
        { id: 2, text: "ǀ᮱᮴ǀ", isCorrect: false },
        { id: 3, text: "ǀ᮵᮱ǀ", isCorrect: false },
        { id: 4, text: "ǀ᮱᮵ǀ", isCorrect: false },
      ],
    },
    {
      question: "Angka ǀ᮲᮰ǀ dibaca...",
      aksara: "ǀ᮲᮰ǀ",
      answers: [
        { id: 1, text: "12", isCorrect: true },
        { id: 2, text: "21", isCorrect: false },
        { id: 3, text: "20", isCorrect: false },
        { id: 4, text: "30", isCorrect: false },
      ],
    },
    {
      question: "Angka 27 ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ǀ᮵᮵ǀ", isCorrect: false },
        { id: 2, text: "ǀ᮲᮷ǀ", isCorrect: false },
        { id: 3, text: "ǀ᮳᮸ǀ", isCorrect: true },
        { id: 4, text: "ǀ᮷᮲ǀ", isCorrect: false },
      ],
    },
    {
      question: "Angka ǀ᮸᮶ǀ dibaca...",
      aksara: "ǀ᮸᮶ǀ",
      answers: [
        { id: 1, text: "85", isCorrect: false },
        { id: 2, text: "68", isCorrect: false },
        { id: 3, text: "86", isCorrect: true },
        { id: 4, text: "68", isCorrect: false },
      ],
    },
    {
      question: "Angka 49 ditulis kumaha?",
      aksara: "",
      answers: [
        { id: 1, text: "ǀ᮷᮴ǀ", isCorrect: false },
        { id: 2, text: "ǀ᮸᮹ǀ", isCorrect: false },
        { id: 3, text: "ǀ᮴᮹ǀ", isCorrect: true },
        { id: 4, text: "ǀ᮹᮴ǀ", isCorrect: false },
      ],
    },
    {
      question: "Angka ǀ᮵᮷ǀ dibaca...",
      aksara: "ǀ᮵᮷ǀ",
      answers: [
        { id: 1, text: "58", isCorrect: false },
        { id: 2, text: "57", isCorrect: true },
        { id: 3, text: "75", isCorrect: false },
        { id: 4, text: "85", isCorrect: false },
      ],
    },
    {
      question: "Angka 62 ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ǀ᮶᮲ǀ", isCorrect: true },
        { id: 2, text: "ǀ᮷᮲ǀ", isCorrect: false },
        { id: 3, text: "ǀ᮵᮲ǀ", isCorrect: false },
        { id: 4, text: "ǀ᮲᮶ǀ", isCorrect: false },
      ],
    },
    {
      question: "Angka ǀ᮷᮷ǀ dibaca...",
      aksara: "ǀ᮷᮷ǀ",
      answers: [
        { id: 1, text: "71", isCorrect: false },
        { id: 2, text: "77", isCorrect: true },
        { id: 3, text: "87", isCorrect: false },
        { id: 4, text: "70", isCorrect: false },
      ],
    },
    {
      question: "Angka 90 ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ǀ᮹᮰ǀ", isCorrect: true },
        { id: 2, text: "ǀ᮹᮱ǀ", isCorrect: false },
        { id: 3, text: "ǀ᮷᮰ǀ", isCorrect: false },
        { id: 4, text: "ǀ᮸᮰ǀ", isCorrect: false },
      ],
    },
    {
      question: "Angka ǀ᮱᮳ǀ dibaca...",
      aksara: "ǀ᮱᮳ǀ",
      answers: [
        { id: 1, text: "12", isCorrect: false },
        { id: 2, text: "13", isCorrect: true },
        { id: 3, text: "31", isCorrect: false },
        { id: 4, text: "21", isCorrect: false },
      ],
    },
    {
      question: "Angka 125 ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ǀ᮱᮲᮵ǀ", isCorrect: true },
        { id: 2, text: "᮲᮱᮵", isCorrect: false },
        { id: 3, text: "᮵᮲᮱", isCorrect: false },
        { id: 4, text: "᮱᮵᮲", isCorrect: false },
      ],
    },
    {
      question: "Angka ᮲᮳᮴ dibaca...",
      aksara: "᮲᮳᮴",
      answers: [
        { id: 1, text: "432", isCorrect: false },
        { id: 2, text: "243", isCorrect: false },
        { id: 3, text: "324", isCorrect: true },
        { id: 4, text: "234", isCorrect: false },
      ],
    },
    {
      question: "Angka 500 ditulis... ᮵",
      aksara: "",
      answers: [
        { id: 1, text: "᮷᮰᮰", isCorrect: false },
        { id: 2, text: "᮵᮰᮰", isCorrect: false },
        { id: 3, text: "᮵᮰", isCorrect: false },
        { id: 4, text: "᮵", isCorrect: true },
      ],
    },
    {
      question: "Angka ᮱᮰᮰᮰ dibaca...",
      aksara: "᮱᮰᮰᮰",
      answers: [
        { id: 1, text: "1000", isCorrect: true },
        { id: 2, text: "100", isCorrect: false },
        { id: 3, text: "10000", isCorrect: false },
        { id: 4, text: "10", isCorrect: false },
      ],
    },
    {
      question: "Angka 2456 ditulis kumaha?",
      aksara: "",
      answers: [
        { id: 1, text: "᮲᮴᮵᮶", isCorrect: true },
        { id: 2, text: "᮴᮲᮶᮵", isCorrect: false },
        { id: 3, text: "᮵᮶᮲᮴", isCorrect: false },
        { id: 4, text: "᮲᮵᮴᮶", isCorrect: false },
      ],
    },
    {
      question: "Angka ᮷᮸᮹᮰ dibaca...",
      aksara: "᮷᮸᮹᮰",
      answers: [
        { id: 1, text: "9870", isCorrect: false },
        { id: 2, text: "789", isCorrect: false },
        { id: 3, text: "7890", isCorrect: true },
        { id: 4, text: "7980", isCorrect: false },
      ],
    },
    {
      question: "Angka 1945 ditulis kumaha?",
      aksara: "",
      answers: [
        { id: 1, text: "᮱᮹᮵᮴", isCorrect: true },
        { id: 2, text: "᮱᮴᮹᮵", isCorrect: false },
        { id: 3, text: "᮱᮹᮴᮵", isCorrect: false },
        { id: 4, text: "᮴᮱᮹᮵", isCorrect: false },
      ],
    },
    {
      question: "Angka ǀ᮳᮰᮱᮲ǀ dibaca...",
      aksara: "ǀ᮳᮰᮱᮲ǀ",
      answers: [
        { id: 1, text: "3102", isCorrect: true },
        { id: 2, text: "2103", isCorrect: false },
        { id: 3, text: "3021", isCorrect: false },
        { id: 4, text: "3012", isCorrect: false },
      ],
    },
    {
      question: "Angka 605 ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ǀ᮶᮵ǀ", isCorrect: false },
        { id: 2, text: "ǀ᮶᮰ǀ", isCorrect: false },
        { id: 3, text: "ǀ᮵᮰᮶ǀ", isCorrect: false },
        { id: 4, text: "ǀ᮶᮰᮵ǀ", isCorrect: true },
      ],
    },
    {
      question: "Angka ǀ᮹᮸᮶ǀ dibaca...",
      aksara: "ǀ᮹᮸᮶ǀ",
      answers: [
        { id: 1, text: "896", isCorrect: true },
        { id: 2, text: "968", isCorrect: false },
        { id: 3, text: "689", isCorrect: false },
        { id: 4, text: "986", isCorrect: false },
      ],
    },
  ];

  const maxScore = questions.length * 100;
  const currentQ = questions[currentQuestion];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  // Play audio saat soal pertama dibuka
  useEffect(() => {
    if (currentQuestion === 0) {
      playMasukSoalSound();
    }
  }, [currentQuestion]);

  const handleAnswerClick = (answer: Answer) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(answer.id);
    if (answer.isCorrect) {
      setFeedback("correct");
      setScore((prev) => prev + 100);
      setCorrectAnswers((prev) => prev + 1);
      playCorrectSound();
    } else {
      setFeedback("wrong");
      setWrongAnswers((prev) => prev + 1);
      playWrongSound();
    }
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion((prev) => prev + 1);
        resetQuestion();
      } else {
        handleComplete();
      }
    }, 1000);
  };

  const resetQuestion = () => {
    setSelectedAnswer(null);
    setFeedback(null);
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
    // Calculate accuracy
    const accuracy = (correctAnswers / (correctAnswers + wrongAnswers)) * 100;
    // Lulus jika accuracy >= 80
    const isLulus = accuracy >= 80;
    // Only save progress, do not navigate
    await saveProgress({
      score,
      timeSpent: timeElapsed,
      isCompleted: true,
      correctAnswers,
      wrongAnswers,
    });
    // Simpan skor terakhir ke localStorage
    localStorage.setItem("lastScoreLevel4", String(score));
    playSelesaiSound(isLulus);
    setShowCompletion(true);
  };

  const handleRetry = () => {
    setScore(0);
    setCorrectAnswers(0);
    setWrongAnswers(0);
    setCurrentQuestion(0);
    setTimeElapsed(0);
    setShowCompletion(false);
    resetQuestion();
  };

  return (
    <>
      <GameLayout
        title="Belajar Angka Aksara Sunda"
        level={4}
        score={score}
        timeElapsed={timeElapsed}
      >
        <div className="max-w-4xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">
                Soal {currentQuestion + 1} dari {questions.length}
              </span>
              <span className="text-sm text-gray-600">
                {Math.round((currentQuestion / questions.length) * 100)}%
                Selesai
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-orange-500 to-blue-500 h-3 rounded-full transition-all duration-500"
                style={{
                  width: `${(currentQuestion / questions.length) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Aksara Display */}
          <div className="bg-white rounded-2xl shadow-lg p-12 mb-8 text-center">
            <div className="text-9xl font-bold text-orange-600 mb-4 animate-bounce">
              {currentQ.aksara}
            </div>
            <h2 className="text-2xl font-semibold text-gray-800">
              {currentQ.question}
            </h2>
          </div>

          {/* Answers */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {currentQ.answers.map((answer) => (
              <button
                key={answer.id}
                onClick={() => handleAnswerClick(answer)}
                disabled={selectedAnswer !== null}
                className={`p-8 text-2xl font-bold rounded-xl transition-all transform hover:scale-105 ${
                  selectedAnswer === answer.id
                    ? answer.isCorrect
                      ? "bg-green-500 text-white shadow-lg scale-105"
                      : "bg-red-500 text-white shadow-lg scale-105"
                    : "bg-white text-gray-800 hover:bg-gray-50 shadow-md"
                } ${
                  selectedAnswer !== null
                    ? "cursor-not-allowed"
                    : "cursor-pointer"
                }`}
              >
                {answer.text}
              </button>
            ))}
          </div>

          {/* Feedback */}
          {feedback && (
            <div
              className={`text-center p-6 rounded-xl animate-fade-in ${
                feedback === "correct"
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              <p className="text-2xl font-bold">
                {feedback === "correct" ? "✓ Benar!" : "✗ Salah, coba lagi!"}
              </p>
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
        level={4}
        onRetry={handleRetry}
        onBackToGames={() => {
          setShowCompletion(false);
          navigate("/games");
        }}
        onNextLevel={() => {
          setShowCompletion(false);
        }}
      />
    </>
  );
}
