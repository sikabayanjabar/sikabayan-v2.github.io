import { useState, useEffect } from "react";
import GameLayout from "../GameLayout";
import CompletionModal from "../CompletionModal";
import useGameProgress from "../useGameProgress";

interface Answer {
  id: number;
  text: string;
  isCorrect: boolean;
}

export default function Level1Huruf() {
  const { completeGame } = useGameProgress(1, "huruf");

  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [showCompletion, setShowCompletion] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);

  const questions = [
    {
      aksara: "ᮃ",
      latin: "A",
      audio: "/assets/audio/huruf-a.mp3",
      question: "Huruf Sunda apakah ini?",
      answers: [
        { id: 1, text: "A", isCorrect: true },
        { id: 2, text: "E", isCorrect: false },
        { id: 3, text: "I", isCorrect: false },
        { id: 4, text: "U", isCorrect: false },
      ],
    },
    {
      aksara: "ᮃ",
      latin: "A",
      audio: "/assets/audio/huruf-a.mp3",
      question: "Bunyi huruf ini adalah?",
      answers: [
        { id: 1, text: "A", isCorrect: true },
        { id: 2, text: "O", isCorrect: false },
        { id: 3, text: "I", isCorrect: false },
        { id: 4, text: "E", isCorrect: false },
      ],
    },
    {
      aksara: "ᮃ",
      latin: "A",
      audio: "/assets/audio/huruf-a.mp3",
      question: "Pilih huruf latin yang sesuai",
      answers: [
        { id: 1, text: "O", isCorrect: false },
        { id: 2, text: "A", isCorrect: true },
        { id: 3, text: "U", isCorrect: false },
        { id: 4, text: "E", isCorrect: false },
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

  // Play audio on mount and question change
  useEffect(() => {
    playAudio();
  }, [currentQuestion]);

  const playAudio = () => {
    const audio = new Audio(currentQ.audio);
    audio.play().catch((err) => console.error("Audio play error:", err));
  };

  const handleAnswerClick = (answer: Answer) => {
    if (selectedAnswer !== null) return; // Prevent double click

    setSelectedAnswer(answer.id);

    if (answer.isCorrect) {
      setFeedback("correct");
      setScore((prev) => prev + 100);
      setCorrectAnswers((prev) => prev + 1);
      playCorrectSound();

      setTimeout(() => {
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion((prev) => prev + 1);
          resetQuestion();
        } else {
          handleComplete();
        }
      }, 1500);
    } else {
      setFeedback("wrong");
      setWrongAnswers((prev) => prev + 1);
      playWrongSound();

      setTimeout(() => {
        resetQuestion();
      }, 1500);
    }
  };

  const resetQuestion = () => {
    setSelectedAnswer(null);
    setFeedback(null);
  };

  const playCorrectSound = () => {
    const audio = new Audio("/assets/audio/correct.mp3");
    audio.play().catch(() => {});
  };

  const playWrongSound = () => {
    const audio = new Audio("/assets/audio/wrong.mp3");
    audio.play().catch(() => {});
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
            <div className="mb-6">
              <button
                onClick={playAudio}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition shadow-lg"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z" />
                </svg>
                Dengar Suara
              </button>
            </div>

            <div className="text-9xl font-bold text-orange-600 mb-4 animate-bounce">
              {currentQ.aksara}
            </div>

            <div className="text-4xl font-bold text-gray-700 mb-6">
              "{currentQ.latin}"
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
      />
    </>
  );
}
