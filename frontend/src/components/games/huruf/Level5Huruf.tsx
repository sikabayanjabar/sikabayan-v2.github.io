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

export default function Level5Huruf() {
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

  const { saveProgress } = useGameProgress(5, "huruf");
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
      question: "opak cau' (Kadaharan has Sunda) ditulis kumaha?",
      aksara: "",
      answers: [
        { id: 1, text: "ᮇᮕᮊ᮪ ᮎᮧ", isCorrect: false },
        { id: 2, text: "ᮇᮕᮊᮀ ᮎᮤᮅ", isCorrect: false },
        { id: 3, text: "ᮇᮕᮊ᮪ ᮎᮅ", isCorrect: true },
        { id: 4, text: "ᮇᮕᮊ ᮎᮥ", isCorrect: false },
      ],
    },
    {
      question: "Kecap 'kamana' (naroskeun tempat) ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮊᮙᮧᮔ", isCorrect: false },
        { id: 2, text: "ᮊᮙᮔ", isCorrect: true },
        { id: 3, text: "ᮊᮙᮔᮥ", isCorrect: false },
        { id: 4, text: "ᮊᮙᮨᮔ", isCorrect: false },
      ],
    },
    {
      question: "sangu haneut ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮞᮌᮥ ᮠᮔᮨᮅᮒ᮪", isCorrect: false },
        { id: 2, text: "ᮞᮍᮥ ᮠᮔᮨᮒ᮪", isCorrect: false },
        { id: 3, text: "ᮞᮌᮥ ᮠᮔᮧᮒ᮪", isCorrect: true },
        { id: 4, text: "ᮞᮍᮥ ᮠᮔᮨᮅᮒ᮪", isCorrect: false },
      ],
    },
    {
      question: "Gabungan kecap ᮘᮥᮊᮥ ᮊᮥᮛᮤᮀ dibaca...",
      aksara: "ᮘᮥᮊᮥ ᮊᮥᮛᮤᮀ",
      answers: [
        { id: 1, text: "Buku Kuring", isCorrect: true },
        { id: 2, text: "Buku Kurang", isCorrect: false },
        { id: 3, text: "Basa Kurung", isCorrect: false },
        { id: 4, text: "Buku Konéng", isCorrect: false },
      ],
    },
    {
      question: "imah gedé ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮄᮙᮁ ᮌᮨᮓᮦ", isCorrect: false },
        { id: 2, text: "ᮄᮙ ᮌᮨᮓᮦ", isCorrect: false },
        { id: 3, text: "ᮄᮙᮂ ᮍᮨᮓᮦ", isCorrect: true },
        { id: 4, text: "ᮄᮙᮤᮂ ᮌᮨᮓᮦ", isCorrect: false },
      ],
    },
    {
      question: "Kecap 'beuteung ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮘᮨᮅᮒᮤᮀ", isCorrect: true },
        { id: 2, text: "ᮘᮧᮅᮒᮧᮀ", isCorrect: false },
        { id: 3, text: "ᮘᮨᮅᮒᮨᮀ", isCorrect: false },
        { id: 4, text: "ᮘᮩᮒᮩ ᮀ", isCorrect: false },
      ],
    },
    {
      question: "Gabungan kecap ᮒᮅᮔ᮪ ǀ᮲᮰᮲᮹ǀ dibaca...",
      aksara: "ᮒᮅᮔ᮪ ǀ᮲᮰᮲᮹ǀ",
      answers: [
        { id: 1, text: "Taun 2028", isCorrect: false },
        { id: 2, text: "Taun 2029", isCorrect: true },
        { id: 3, text: "Taun 2092", isCorrect: false },
        { id: 4, text: "Taun 2019", isCorrect: false },
      ],
    },
    {
      question: "hejo tihang ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮠᮦᮏᮧ ᮒᮤᮠᮀ", isCorrect: true },
        { id: 2, text: "ᮠᮨᮏᮧ ᮒᮤᮠᮀ", isCorrect: false },
        { id: 3, text: "ᮠᮨᮏᮥ ᮒᮤᮠᮀ", isCorrect: false },
        { id: 4, text: "ᮠᮨᮏᮧ ᮒᮤᮠ᮪", isCorrect: false },
      ],
    },
    {
      question: "Kecap 'sawarga'  ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮞᮣᮝᮁᮍ", isCorrect: false },
        { id: 2, text: "ᮞᮝᮢᮦᮌ", isCorrect: false },
        { id: 3, text: "ᮞᮝᮢᮍ", isCorrect: true },
        { id: 4, text: "ᮞᮝᮁᮍ", isCorrect: false },
      ],
    },
    {
      question: "panto muka ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮕᮔ᮪ᮒᮥ ᮙᮧᮊ", isCorrect: false },
        { id: 2, text: "ᮕᮔ᮪ᮒᮧ ᮙᮊᮥ", isCorrect: false },
        { id: 3, text: "ᮕᮔ᮪ᮒᮧ ᮙᮥᮊ", isCorrect: true },
        { id: 4, text: "ᮕᮔᮀᮒᮧ ᮙᮥᮊ", isCorrect: false },
      ],
    },
    {
      question: "Kecap ᮘᮦᮔ᮪ᮒᮀ ᮍᮨᮓᮦ dibaca...",
      aksara: "ᮘᮦᮔ᮪ᮒᮀ ᮍᮨᮓᮦ",
      answers: [
        { id: 1, text: "Bonténg Gedé", isCorrect: false },
        { id: 2, text: "Béntar Gedé", isCorrect: false },
        { id: 3, text: "Béntang Gedé", isCorrect: true },
        { id: 4, text: "Banténg Gedé", isCorrect: false },
      ],
    },
    {
      question: "“meuli jeruk” ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮙᮨᮜᮥ ᮏᮨᮛᮥᮊ᮪", isCorrect: true },
        { id: 2, text: "ᮙᮨᮤᮜᮤ ᮏᮢᮨᮊ᮪", isCorrect: false },
        { id: 3, text: "ᮙᮨᮅᮜᮤ ᮏᮨᮢᮥᮊ᮪", isCorrect: false },
        { id: 4, text: "ᮙᮧᮜᮤ ᮏᮧᮛᮊ᮪", isCorrect: false },
      ],
    },
    {
      question: "ka sawah ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮊ ᮞᮝᮠ", isCorrect: true },
        { id: 2, text: "ᮊ ᮞᮝᮁ", isCorrect: false },
        { id: 3, text: "ᮊ ᮞᮝᮀ", isCorrect: false },
        { id: 4, text: "ᮊ ᮞᮝᮂ", isCorrect: false },
      ],
    },
    {
      question: "Kecap ᮅᮎᮤ ᮀᮠᮤᮓᮩ ᮀ dibaca...",
      aksara: "ᮅᮎᮤ ᮀᮠᮤᮓᮩ ᮀ",
      answers: [
        { id: 1, text: "Ucing Hérang", isCorrect: false },
        { id: 2, text: "Ucing Héjo", isCorrect: false },
        { id: 3, text: "Ucing Hideung", isCorrect: true },
        { id: 4, text: "Ucing Hideup", isCorrect: false },
      ],
    },
    {
      question: "Kecap 'pamingkal ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮕᮙᮤᮀᮊᮜᮁ", isCorrect: false },
        { id: 2, text: "ᮕᮙᮧᮀᮊᮜ᮪", isCorrect: false },
        { id: 3, text: "ᮕᮙᮤ ᮀᮊᮜ᮪", isCorrect: true },
        { id: 4, text: "ᮕᮙᮨ ᮀᮊᮜ᮪", isCorrect: false },
      ],
    },
    {
      question: "amis cau ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮃᮙᮤᮞ᮪ ᮎᮅ", isCorrect: true },
        { id: 2, text: "ᮃᮙᮤᮞ ᮎᮅ", isCorrect: false },
        { id: 3, text: "ᮃᮙᮤᮞᮁ ᮎᮅ", isCorrect: false },
        { id: 4, text: "ᮃᮙᮤᮞ᮪ ᮎᮇ", isCorrect: false },
      ],
    },
    {
      question: "Kecap ᮏᮙ᮪ ᮷ dibaca...",
      aksara: "ᮏᮙ᮪ ᮷",
      answers: [
        { id: 1, text: "Jam 1", isCorrect: false },
        { id: 2, text: "Jam 7", isCorrect: true },
        { id: 3, text: "Jam 9", isCorrect: false },
        { id: 4, text: "Jam 8", isCorrect: false },
      ],
    },
    {
      question: "caina hérang' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮎᮄᮔ ᮠᮦᮛᮀ", isCorrect: true },
        { id: 2, text: "ᮎᮤᮔ ᮠᮢᮀ", isCorrect: false },
        { id: 3, text: "ᮎᮄᮔ ᮠᮨᮛᮀ", isCorrect: false },
        { id: 4, text: "ᮎᮦᮃᮔ ᮠᮨᮛᮀ", isCorrect: false },
      ],
    },
    {
      question: "Kecap 'sapopoé ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮞᮕᮧᮕᮨ", isCorrect: false },
        { id: 2, text: "ᮞᮕᮧᮕᮤᮆ", isCorrect: false },
        { id: 3, text: "ᮞᮕᮧᮕᮧᮦ", isCorrect: false },
        { id: 4, text: "ᮞᮕᮧᮕᮧᮆ", isCorrect: true },
      ],
    },
    {
      question: "‘datang deui’ ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮓᮒᮀ ᮓᮩᮄ", isCorrect: true },
        { id: 2, text: "ᮓᮒᮀ ᮓᮨᮅᮄ", isCorrect: false },
        { id: 3, text: "ᮓᮒᮀ ᮓᮥᮄ", isCorrect: false },
        { id: 4, text: "ᮓᮒᮀ ᮓᮦᮄ", isCorrect: false },
      ],
    },
    {
      question: "Kecap 'susu murni’ ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮞᮥᮞᮥ ᮙᮥᮀᮔᮤ", isCorrect: false },
        { id: 2, text: "ᮞᮥᮞᮥ ᮙᮥᮁᮔᮥ", isCorrect: true },
        { id: 3, text: "ᮞᮥᮞᮥ ᮙᮤᮛᮔᮤ", isCorrect: false },
        { id: 4, text: "ᮞᮥᮞᮥ ᮙᮥᮁᮔᮤ", isCorrect: false },
      ],
    },
    {
      question: "ᮘᮥᮓᮊ᮪ ᮜᮩᮒᮤᮊ᮪ dibaca...",
      aksara: "ᮘᮥᮓᮊ᮪ ᮜᮩᮒᮤᮊ᮪",
      answers: [
        { id: 1, text: "Budak Letak", isCorrect: false },
        { id: 2, text: "Budak Léték", isCorrect: false },
        { id: 3, text: "Budak Leutik", isCorrect: true },
        { id: 4, text: "Budak Leutur", isCorrect: false },
      ],
    },
    {
      question: "Kecap 'récéh' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮛᮨᮎᮨᮠ", isCorrect: false },
        { id: 2, text: "ᮛᮦᮎᮦᮠ", isCorrect: false },
        { id: 3, text: "ᮛᮦᮎᮦᮂ", isCorrect: true },
        { id: 4, text: "ᮛᮤᮎᮤᮠ", isCorrect: false },
      ],
    },
    {
      question: "dua puluh' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮓᮥᮃ ᮕᮥᮜᮥᮠ᮪", isCorrect: false },
        { id: 2, text: "ᮓᮥᮃ ᮲᮰", isCorrect: false },
        { id: 3, text: "ᮓᮥᮃ ᮕᮥᮜᮤᮠ᮪", isCorrect: false },
        { id: 4, text: "ᮓᮥᮃ ᮕᮥᮜᮥᮂ", isCorrect: true },
      ],
    },
    {
      question: "Kecap ᮕᮛᮔ᮪ᮒᮧᮞ᮪ dibaca...",
      aksara: "ᮕᮛᮔ᮪ᮒᮧᮞ᮪",
      answers: [
        { id: 1, text: "Perantos", isCorrect: false },
        { id: 2, text: "Perentas", isCorrect: false },
        { id: 3, text: "Porontos", isCorrect: false },
        { id: 4, text: "Parantos", isCorrect: true },
      ],
    },
    {
      question: "Frasa 'kopi haneut ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮊᮧᮕᮤ ᮠᮔᮦᮒ᮪", isCorrect: false },
        { id: 2, text: "ᮊᮧᮕᮤ ᮠᮔᮥᮒ᮪", isCorrect: false },
        { id: 3, text: "ᮊᮧᮕᮤ ᮠᮔᮦᮅᮒ᮪", isCorrect: false },
        { id: 4, text: "ᮊᮧᮕᮤ ᮠᮔᮩᮒ᮪", isCorrect: true },
      ],
    },
    {
      question: "Kecap ᮍᮜᮥᮀᮍᮥᮀ dibaca...",
      aksara: "ᮍᮜᮥᮀᮍᮥᮀ",
      answers: [
        { id: 1, text: "Gelanggang", isCorrect: false },
        { id: 2, text: "Galungan", isCorrect: false },
        { id: 3, text: "Galunggung", isCorrect: true },
        { id: 4, text: "Gelungan", isCorrect: false },
      ],
    },
    {
      question: "‘balik ti Bandung’ ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮘᮜᮤᮊ᮪ ᮒᮤ ᮘᮔᮀᮓᮥᮀ", isCorrect: false },
        { id: 2, text: "ᮘᮜᮤᮊ ᮒᮤ ᮘᮔ᮪ᮓᮥᮀ", isCorrect: false },
        { id: 3, text: "ᮘᮜᮤᮊ᮪ ᮒᮤ ᮘᮔ᮪ᮓᮥᮀ", isCorrect: true },
        { id: 4, text: "ᮘᮜᮤᮊ᮪ ᮒᮤ ᮘᮔ᮪ᮓᮥᮁ", isCorrect: false },
      ],
    },
    {
      question: "Kecap 'ngawitan’ ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮌᮝᮤᮒᮔ᮪", isCorrect: true },
        { id: 2, text: "ᮌᮤᮝᮤᮒᮔ᮪", isCorrect: false },
        { id: 3, text: "ᮍ᮪ᮝᮤᮒᮔ᮪", isCorrect: false },
        { id: 4, text: "ᮍᮝᮤᮒᮔ᮪", isCorrect: false },
      ],
    },
    {
      question: "Frasa ᮜᮤᮙ ᮛᮒᮥᮞ᮪ ᮱᮳᮵ dibaca...",
      aksara: "ᮜᮤᮙ ᮛᮒᮥᮞ᮪ ᮱᮳᮵",
      answers: [
        { id: 1, text: "Lima Ribu 135", isCorrect: false },
        { id: 2, text: "Tujuh Ratus 135", isCorrect: false },
        { id: 3, text: "Lima Ratus 125", isCorrect: false },
        { id: 4, text: "Lima Ratus 135", isCorrect: true },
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
    localStorage.setItem("lastScoreLevel5", String(score));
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
        title="Belajar Kata dan kalimat sederhana Aksara Sunda"
        level={5}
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
        level={5}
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
