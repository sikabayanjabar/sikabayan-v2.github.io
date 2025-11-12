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

export default function Level1Huruf() {
  // ...existing code...

  // ...existing code...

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
  // ...existing code...

  const { saveProgress } = useGameProgress(1, "huruf");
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

  // ...existing code...

  const questions = [
    {
      question: "Anu mana di handap ieu anu mangrupikeun huruf swara 'i'?",
      aksara: "",
      answers: [
        { id: 1, text: "ᮃ", isCorrect: false },
        { id: 2, text: "ᮅ", isCorrect: false },
        { id: 3, text: "ᮆ", isCorrect: false },
        { id: 4, text: "ᮄ", isCorrect: true },
      ],
    },
    {
      question: "Huruf ᮅ nyaéta sora swara...",
      aksara: "ᮅ",
      answers: [
        { id: 1, text: "e", isCorrect: false },
        { id: 2, text: "o", isCorrect: false },
        { id: 3, text: "u", isCorrect: true },
        { id: 4, text: "i", isCorrect: false },
      ],
    },
    {
      question: "Anu mana anu mangrupikeun huruf swara 'é'?",
      aksara: "",
      answers: [
        { id: 1, text: "ᮆ", isCorrect: true },
        { id: 2, text: "ᮇ", isCorrect: false },
        { id: 3, text: "ᮅ", isCorrect: false },
        { id: 4, text: "ᮄ", isCorrect: false },
      ],
    },
    {
      question: "Huruf ᮃ nyaéta sora swara...",
      aksara: "ᮃ",
      answers: [
        { id: 1, text: "i", isCorrect: false },
        { id: 2, text: "u", isCorrect: false },
        { id: 3, text: "a", isCorrect: true },
        { id: 4, text: "e", isCorrect: false },
      ],
    },
    {
      question: "Anu mana anu mangrupikeun huruf swara 'o'?",
      aksara: "",
      answers: [
        { id: 1, text: "ᮇ", isCorrect: false },
        { id: 2, text: "ᮅ", isCorrect: true },
        { id: 3, text: "ᮃ", isCorrect: false },
        { id: 4, text: "ᮆ", isCorrect: false },
      ],
    },
    {
      question: "Anu mana ti handap ieu anu kalebet huruf swara?",
      aksara: "",
      answers: [
        { id: 1, text: "ᮊ, ᮌ, ᮓ", isCorrect: false },
        { id: 2, text: "ᮒ, ᮎ, ᮘ", isCorrect: false },
        { id: 3, text: "ᮃ, ᮄ, ᮅ", isCorrect: true },
        { id: 4, text: "ᮠ, ᮙ, ᮔ", isCorrect: false },
      ],
    },
    {
      question: "Huruf ᮄ nyaéta sora swara...",
      aksara: "ᮄ",
      answers: [
        { id: 1, text: "o", isCorrect: false },
        { id: 2, text: "a", isCorrect: false },
        { id: 3, text: "i", isCorrect: true },
        { id: 4, text: "eu", isCorrect: false },
      ],
    },
    {
      question: "Huruf ᮞ nyaéta sora konsonan...",
      aksara: "ᮞ",
      answers: [
        { id: 1, text: "da", isCorrect: false },
        { id: 2, text: "ka", isCorrect: false },
        { id: 3, text: "sa", isCorrect: true },
        { id: 4, text: "na", isCorrect: false },
      ],
    },
    {
      question: "Huruf konsonan 'pa' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮓ", isCorrect: false },
        { id: 2, text: "ᮕ", isCorrect: true },
        { id: 3, text: "ᮊ", isCorrect: false },
        { id: 4, text: "ᮘ", isCorrect: false },
      ],
    },
    {
      question: "Huruf ᮛ nyaéta sora konsonan...",
      aksara: "ᮛ",
      answers: [
        { id: 1, text: "ra", isCorrect: true },
        { id: 2, text: "wa", isCorrect: false },
        { id: 3, text: "la", isCorrect: false },
        { id: 4, text: "ya", isCorrect: false },
      ],
    },
    {
      question: "Sora 'la' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮜ", isCorrect: true },
        { id: 2, text: "ᮎ", isCorrect: false },
        { id: 3, text: "ᮛ", isCorrect: false },
        { id: 4, text: "ᮠ", isCorrect: false },
      ],
    },
    {
      question: "Hurup anu mangrupi “ka” nyaèta ….",
      aksara: "",
      answers: [
        { id: 1, text: "ᮌ", isCorrect: false },
        { id: 2, text: "ᮊ", isCorrect: true },
        { id: 3, text: "ᮓ", isCorrect: false },
        { id: 4, text: "ᮎ", isCorrect: false },
      ],
    },
    {
      question: "Huruf ᮌ nyaéta sora konsonan...",
      aksara: "ᮌ",
      answers: [
        { id: 1, text: "ka", isCorrect: false },
        { id: 2, text: "nga", isCorrect: true },
        { id: 3, text: "sa", isCorrect: false },
        { id: 4, text: "da", isCorrect: false },
      ],
    },
    {
      question: "Sora 'na' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮎ", isCorrect: false },
        { id: 2, text: "ᮔ", isCorrect: true },
        { id: 3, text: "ᮙ", isCorrect: false },
        { id: 4, text: "ᮓ", isCorrect: false },
      ],
    },
    {
      question: "Huruf konsonan 'ma' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮘ", isCorrect: false },
        { id: 2, text: "ᮎ", isCorrect: false },
        { id: 3, text: "ᮙ", isCorrect: true },
        { id: 4, text: "ᮓ", isCorrect: false },
      ],
    },
    {
      question: "Huruf ᮎ nyaéta sora...",
      aksara: "ᮎ",
      answers: [
        { id: 1, text: "la", isCorrect: false },
        { id: 2, text: "sa", isCorrect: true },
        { id: 3, text: "ha", isCorrect: false },
        { id: 4, text: "ca", isCorrect: false },
      ],
    },
    {
      question: "Sora 'ba' nyaéta huruf...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮘ", isCorrect: true },
        { id: 2, text: "ᮕ", isCorrect: false },
        { id: 3, text: "ᮓ", isCorrect: false },
        { id: 4, text: "ᮙ", isCorrect: false },
      ],
    },
    {
      question: "Anu mana anu mangrupikeun huruf ngalagena 'da'?",
      aksara: "",
      answers: [
        { id: 1, text: "ᮎ", isCorrect: false },
        { id: 2, text: "ᮙ", isCorrect: false },
        { id: 3, text: "ᮓ", isCorrect: true },
        { id: 4, text: "ᮏ", isCorrect: false },
      ],
    },
    {
      question: "Huruf ᮚ nyaéta sora konsonan...",
      aksara: "ᮚ",
      answers: [
        { id: 1, text: "ya", isCorrect: true },
        { id: 2, text: "ga", isCorrect: false },
        { id: 3, text: "ja", isCorrect: false },
        { id: 4, text: "ca", isCorrect: false },
      ],
    },
    {
      question: "Anu mangrupi huruf ngalagena “xa” nyaéta …",
      aksara: "",
      answers: [
        { id: 1, text: "ᮏ", isCorrect: false },
        { id: 2, text: "ᮙ", isCorrect: false },
        { id: 3, text: "ᮎ", isCorrect: false },
        { id: 4, text: "ᮟ", isCorrect: true },
      ],
    },
    {
      question: "Huruf ᮗ nyaéta sora konsonan...",
      aksara: "ᮗ",
      answers: [
        { id: 1, text: "ra", isCorrect: false },
        { id: 2, text: "nya", isCorrect: true },
        { id: 3, text: "na", isCorrect: false },
        { id: 4, text: "va", isCorrect: false },
      ],
    },
    {
      question: "Sora 'ta' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮕ", isCorrect: false },
        { id: 2, text: "ᮓ", isCorrect: false },
        { id: 3, text: "ᮒ", isCorrect: true },
        { id: 4, text: "ᮏ", isCorrect: false },
      ],
    },
    {
      question: "Huruf ᮍ nyaéta sora konsonan...",
      aksara: "ᮍ",
      answers: [
        { id: 1, text: "ka", isCorrect: false },
        { id: 2, text: "nya", isCorrect: false },
        { id: 3, text: "nga", isCorrect: true },
        { id: 4, text: "ga", isCorrect: false },
      ],
    },
    {
      question: "Anu mana anu mangrupi huruf ngalagena 'ha'?",
      aksara: "",
      answers: [
        { id: 1, text: "ᮚ", isCorrect: false },
        { id: 2, text: "ᮠ", isCorrect: true },
        { id: 3, text: "ᮛ", isCorrect: false },
        { id: 4, text: "ᮎ", isCorrect: false },
      ],
    },
    {
      question: "Huruf ᮝ nyaéta sora...",
      aksara: "ᮝ",
      answers: [
        { id: 1, text: "wa", isCorrect: true },
        { id: 2, text: "ya", isCorrect: false },
        { id: 3, text: "sa", isCorrect: false },
        { id: 4, text: "la", isCorrect: false },
      ],
    },
    {
      question: "Huruf 'fa' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮖ", isCorrect: true },
        { id: 2, text: "ᮜ", isCorrect: false },
        { id: 3, text: "ᮖ", isCorrect: true },
        { id: 4, text: "ᮕ", isCorrect: false },
      ],
    },
    {
      question: "Huruf ᮋ dibaca...",
      aksara: "ᮋ",
      answers: [
        { id: 1, text: "ka", isCorrect: false },
        { id: 2, text: "qa", isCorrect: false },
        { id: 3, text: "ha", isCorrect: true },
        { id: 4, text: "da", isCorrect: false },
      ],
    },
    {
      question: "Sora 'ba' sareng 'na' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮕᮔ", isCorrect: false },
        { id: 2, text: "ᮓᮔ", isCorrect: false },
        { id: 3, text: "ᮘᮔ", isCorrect: true },
        { id: 4, text: "ᮙᮔ", isCorrect: false },
      ],
    },
    {
      question: "Huruf ᮥᮥᮐ dibaca...",
      aksara: "ᮥᮥᮐ",
      answers: [
        { id: 1, text: "ga", isCorrect: false },
        { id: 2, text: "ha", isCorrect: false },
        { id: 3, text: "za", isCorrect: false },
        { id: 4, text: "xa", isCorrect: true },
      ],
    },
    {
      question: "hurup ᮗ, ᮋ, ᮟ kaasup kana hurup . . .",
      aksara: "ᮗ, ᮋ, ᮟ",
      answers: [
        { id: 1, text: "ngalagena", isCorrect: true },
        { id: 2, text: "serepan", isCorrect: false },
        { id: 3, text: "vocal", isCorrect: false },
        { id: 4, text: "swara", isCorrect: false },
      ],
    },
  ];

  const maxScore = questions.length * 100;
  const currentQ = questions[currentQuestion];

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleAnswerClick = (answer: Answer) => {
    if (selectedAnswer !== null) return; // Prevent double click
    setSelectedAnswer(answer.id);
    // Catat jawaban ke database di sini jika perlu (benar/salah)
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
    // Calculate passing criteria by score
    const isLulus = score >= 80;
    //const now = new Date().toISOString();
    // Only save progress, do not navigate
    await saveProgress({
      score,
      timeSpent: timeElapsed,
      isCompleted: true,
      correctAnswers,
      wrongAnswers,
    });
    // Simpan skor terakhir ke localStorage
    localStorage.setItem("lastScoreLevel1", String(score));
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
        title="Belajar Huruf A"
        level={1}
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
        level={1}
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
