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

export default function Level2Huruf() {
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

  const { saveProgress } = useGameProgress(2, "huruf");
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

  // SOAL LEVEL 2
  const questions = [
    // 1
    {
      question:
        "Pikeun ngarobah sora 'ka' (ᮊ) jadi 'ki', rarangken naon anu kudu dipaké?",
      aksara: "",
      answers: [
        { id: 1, text: "Panghulu", isCorrect: true },
        { id: 2, text: "Panyuku", isCorrect: false },
        { id: 3, text: "Pamepet", isCorrect: false },
        { id: 4, text: "Panyecek", isCorrect: false },
      ],
    },
    // 2
    {
      question: "Kecap padi ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮕᮓᮨ", isCorrect: true },
        { id: 2, text: "ᮕᮓᮥ", isCorrect: false },
        { id: 3, text: "ᮕᮓᮤ", isCorrect: false },
        { id: 4, text: "ᮕᮓᮦ", isCorrect: false },
      ],
    },
    // 3
    {
      question:
        "Gabungan huruf ᮓ sareng rarangken pamepe (°ᮨᮨ) ngabentuk sora...",
      aksara: "",
      answers: [
        { id: 1, text: "da", isCorrect: false },
        { id: 2, text: "de", isCorrect: false },
        { id: 3, text: "dé", isCorrect: true },
        { id: 4, text: "di", isCorrect: false },
      ],
    },
    // 4
    {
      question:
        "Sora 'meun' (pikeun kecap meunang) ditulis ku gabungan ᮙ sareng rarangken...",
      aksara: "",
      answers: [
        { id: 1, text: "Paneuleung sareng Panyecek", isCorrect: false },
        { id: 2, text: "Panéléng sareng Panyecek", isCorrect: false },
        { id: 3, text: "Pamepet sareng Panyecek", isCorrect: true },
        { id: 4, text: "Panyuku sareng Panyecek", isCorrect: false },
      ],
    },
    // 5
    {
      question: "Kecap kénéh ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮊᮤᮔᮤᮂ", isCorrect: false },
        { id: 2, text: "ᮊᮨᮔᮨᮂ", isCorrect: true },
        { id: 3, text: "ᮊᮦᮔᮦᮂ", isCorrect: false },
        { id: 4, text: "ᮊᮨᮔᮦᮂ", isCorrect: false },
      ],
    },
    // 6
    {
      question: "Panyuku  (°ᮥ) gunana pikeun ngarobah vokal'a' jadi...",
      aksara: "",
      answers: [
        { id: 1, text: "o", isCorrect: false },
        { id: 2, text: "i", isCorrect: false },
        { id: 3, text: "u", isCorrect: true },
        { id: 4, text: "e", isCorrect: false },
      ],
    },
    // 7
    {
      question: "Sora 'kur' ditulis ku gabungan huruf ᮊ sareng rarangken...",
      aksara: "",
      answers: [
        { id: 1, text: "Panyuku sareng Panglayar", isCorrect: true },
        { id: 2, text: "Panghulu sareng Panyecek", isCorrect: false },
        { id: 3, text: "Panyuku sareng Panyecek", isCorrect: false },
        { id: 4, text: "Pamepet sareng Panglayar", isCorrect: false },
      ],
    },
    // 8
    {
      question:
        "Rarangken Panyecek (°ᮀ) gunana pikeun nambahkeun sora konsonan naon di tungtung suku kecapna?",
      aksara: "",
      answers: [
        { id: 1, text: "y", isCorrect: false },
        { id: 2, text: "ng", isCorrect: true },
        { id: 3, text: "l", isCorrect: false },
        { id: 4, text: "r", isCorrect: false },
      ],
    },
    // 9
    {
      question: "Sora 'nyar' ditulis ku gabungan huruf ᮑ sareng rarangken...",
      aksara: "",
      answers: [
        { id: 1, text: "Rarangken Panglayar hungkul", isCorrect: false },
        { id: 2, text: "Panghulu sareng Panyiku", isCorrect: false },
        { id: 3, text: "Panghulu sareng Panglayar", isCorrect: true },
        { id: 4, text: "Rarangken Panyecek hungkul", isCorrect: false },
      ],
    },
    // 10
    {
      question: "Kecap 'duit' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮓᮥᮄᮒ", isCorrect: true },
        { id: 2, text: "ᮓᮥᮓ᮪", isCorrect: false },
        { id: 3, text: "ᮓᮥᮄᮒ᮪", isCorrect: false },
        { id: 4, text: "ᮓᮥᮄᮒᮀ", isCorrect: false },
      ],
    },
    // 11
    {
      question: "Sora 'cir' (sapertos dina kecap 'cireng') ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮎᮤ ᮁ", isCorrect: true },
        { id: 2, text: "ᮎᮨᮁ", isCorrect: false },
        { id: 3, text: "ᮎᮥᮁ", isCorrect: false },
        { id: 4, text: "ᮎᮧᮁ", isCorrect: false },
      ],
    },
    // 12
    {
      question:
        "Rarangken Panyiku (°ᮣ) gunana pikeun nambahkeun sora konsonan tengah...",
      aksara: "",
      answers: [
        { id: 1, text: "r", isCorrect: true },
        { id: 2, text: "l", isCorrect: false },
        { id: 3, text: "w", isCorrect: false },
        { id: 4, text: "y", isCorrect: false },
      ],
    },
    // 13
    {
      question: "Kecap 'suku' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮞᮥᮊᮤ", isCorrect: false },
        { id: 2, text: "ᮞᮥᮊᮥ", isCorrect: true },
        { id: 3, text: "ᮞᮥᮊ", isCorrect: false },
        { id: 4, text: "ᮞᮥᮊᮦ", isCorrect: false },
      ],
    },
    // 14
    {
      question: "Kecap 'Samudra' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮞᮙᮥᮓᮢ", isCorrect: true },
        { id: 2, text: "ᮞᮙᮓᮢ", isCorrect: false },
        { id: 3, text: "ᮞᮙᮧᮓᮛ", isCorrect: false },
        { id: 4, text: "ᮞᮙᮥᮓᮛ", isCorrect: false },
      ],
    },
    // 15
    {
      question: "Rarangken Paneuleung (°ᮩ) ngarobah vokal 'a' jadi...",
      aksara: "",
      answers: [
        { id: 1, text: "o", isCorrect: false },
        { id: 2, text: "é", isCorrect: false },
        { id: 3, text: "e", isCorrect: false },
        { id: 4, text: "eu", isCorrect: true },
      ],
    },
    // 16
    {
      question: "Kecap 'korsi' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮊᮧᮠᮞᮤ", isCorrect: false },
        { id: 2, text: "ᮊᮧᮀᮞᮤ", isCorrect: false },
        { id: 3, text: "ᮊᮧᮁᮞᮥ", isCorrect: false },
        { id: 4, text: "ᮊᮧᮁᮞᮤ", isCorrect: true },
      ],
    },
    // 17
    {
      question: "Sora 'yé' ditulis ku gabungan huruf ᮚ sareng rarangken...",
      aksara: "",
      answers: [
        { id: 1, text: "Panyuku", isCorrect: false },
        { id: 2, text: "Panghulu", isCorrect: true },
        { id: 3, text: "Pamepet", isCorrect: false },
        { id: 4, text: "Panéléng", isCorrect: false },
      ],
    },
    // 18
    {
      question: "Gabungan ᮞ sareng rarangken Panglayar °ᮁ dibaca...",
      aksara: "",
      answers: [
        { id: 1, text: "sar", isCorrect: true },
        { id: 2, text: "sa", isCorrect: false },
        { id: 3, text: "sang", isCorrect: false },
        { id: 4, text: "sal", isCorrect: false },
      ],
    },
    // 19
    {
      question: "Kecap 'cicing' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮎᮤ ᮀᮎᮤ", isCorrect: true },
        { id: 2, text: "ᮎᮥᮎᮥᮀ", isCorrect: false },
        { id: 3, text: "ᮎᮤ ᮀᮎᮤ", isCorrect: true },
        { id: 4, text: "ᮎᮨᮎᮤ ᮀ", isCorrect: false },
      ],
    },
    // 20
    {
      question: "Pamepet °ᮨ disimpen di mana dina huruf ngalagena?",
      aksara: "",
      answers: [
        { id: 1, text: "Dina garis aksara", isCorrect: true },
        { id: 2, text: "Di luhur", isCorrect: false },
        { id: 3, text: "Di gigir kénca", isCorrect: false },
        { id: 4, text: "Di handap", isCorrect: false },
      ],
    },
    // 21
    {
      question: "Kecap 'biru’  ditulis ...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮘᮛᮥ", isCorrect: false },
        { id: 2, text: "ᮘᮧᮛᮥ", isCorrect: true },
        { id: 3, text: "ᮘᮤᮛᮥ", isCorrect: false },
        { id: 4, text: "ᮘᮤᮛᮧ", isCorrect: false },
      ],
    },
    // 22
    {
      question: "Kecap ᮓᮁᮙᮍ dibaca ...",
      aksara: "",
      answers: [
        { id: 1, text: "dermaga", isCorrect: false },
        { id: 2, text: "darmaga", isCorrect: true },
        { id: 3, text: "daremaga", isCorrect: false },
        { id: 4, text: "durmaga", isCorrect: false },
      ],
    },
    // 23
    {
      question: "Sora 'deng' ditulis ku gabungan huruf ᮓ sareng rarangken...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮓᮩ ᮀ", isCorrect: false },
        { id: 2, text: "ᮓᮤ ᮀ", isCorrect: false },
        { id: 3, text: "ᮓᮨ ᮀ", isCorrect: false },
        { id: 4, text: "ᮓᮦᮀ", isCorrect: true },
      ],
    },
    // 24
    {
      question: "kecap “ngalayang” ditulis ...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮌᮜᮚᮀ", isCorrect: false },
        { id: 2, text: "ᮍᮜᮚᮀ", isCorrect: true },
        { id: 3, text: "ᮌᮜᮀᮚ", isCorrect: false },
        { id: 4, text: "ᮍᮜᮨᮚᮀ", isCorrect: false },
      ],
    },
    // 25
    {
      question: "Sora 'heulang' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮠᮨᮜᮀ", isCorrect: true },
        { id: 2, text: "ᮠᮦᮜᮀ", isCorrect: false },
        { id: 3, text: "ᮠᮩᮜᮀ", isCorrect: false },
        { id: 4, text: "ᮠᮀᮜᮩ", isCorrect: false },
      ],
    },
    // 26
    {
      question: "Kecap 'leuweung' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮜᮥᮝᮥᮀ", isCorrect: true },
        { id: 2, text: "ᮜᮄᮥᮝᮄᮥᮀ", isCorrect: false },
        { id: 3, text: "ᮜᮨᮝᮨ ᮀ", isCorrect: false },
        { id: 4, text: "ᮜᮨᮅᮝᮨᮀ", isCorrect: false },
      ],
    },
    // 27
    {
      question: "Gabungan ᮊ sareng rarangken Panghulu (°ᮤ) ngabentuk sora...",
      aksara: "",
      answers: [
        { id: 1, text: "ki", isCorrect: true },
        { id: 2, text: "ke", isCorrect: false },
        { id: 3, text: "ku", isCorrect: false },
        { id: 4, text: "ko", isCorrect: false },
      ],
    },
    // 28
    {
      question: "Kecap 'seueur' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮞᮅᮛ᮪", isCorrect: false },
        { id: 2, text: "ᮞᮨᮅᮛ᮪", isCorrect: true },
        { id: 3, text: "ᮞᮨᮉᮁ", isCorrect: false },
        { id: 4, text: "ᮞᮨᮉᮛ᮪", isCorrect: false },
      ],
    },
    // 29
    {
      question:
        "Gabungan huruf ᮙ sareng rarangken Panyiku (ᮡ) ngabentuk sora...",
      aksara: "",
      answers: [
        { id: 1, text: "mya", isCorrect: true },
        { id: 2, text: "mwa", isCorrect: false },
        { id: 3, text: "mra", isCorrect: false },
        { id: 4, text: "mla", isCorrect: false },
      ],
    },
    // 30
    {
      question: "Kecap 'héjo' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮠᮦᮏᮧ", isCorrect: true },
        { id: 2, text: "ᮠᮤᮏᮤ", isCorrect: false },
        { id: 3, text: "ᮠᮧᮏᮦ", isCorrect: false },
        { id: 4, text: "ᮠᮨᮏᮧ", isCorrect: false },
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
    localStorage.setItem("lastScoreLevel2", String(score));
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
        level={2}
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
        level={2}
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
