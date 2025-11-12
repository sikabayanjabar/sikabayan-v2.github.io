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

export default function Level3Huruf() {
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

  const { saveProgress } = useGameProgress(3, "huruf");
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
      question:
        "Panyakra (°ᮢ) gunana pikeun nambahkeun sora konsonan naon dina tengah suku kecap?",
      aksara: "°ᮢ",
      answers: [
        { id: 1, text: "l", isCorrect: false },
        { id: 2, text: "r", isCorrect: true },
        { id: 3, text: "w", isCorrect: false },
        { id: 4, text: "y", isCorrect: false },
      ],
    },
    {
      question:
        "Pikeun ngarobah hurup 'ga (ᮍ) jadi go, rarangken naon anu kudu dipaké?",
      aksara: "ᮍ",
      answers: [
        { id: 1, text: "Panéléng", isCorrect: false },
        { id: 2, text: "Panolong", isCorrect: true },
        { id: 3, text: "Panyuku", isCorrect: false },
        { id: 4, text: "Panghulu", isCorrect: false },
      ],
    },
    {
      question: "Kecap 'sawah' dina aksara Sunda ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮞᮝᮂ", isCorrect: true },
        { id: 2, text: "ᮞᮝᮠ", isCorrect: false },
        { id: 3, text: "ᮞᮝᮁ", isCorrect: false },
        { id: 4, text: "ᮞᮝᮀ", isCorrect: false },
      ],
    },
    {
      question:
        "Sora 'tya' (sapertos dina kecap 'satya') ditulis ku gabungan ᮒ sareng rarangken...",
      aksara: "ᮒ",
      answers: [
        { id: 1, text: "Panolong", isCorrect: false },
        { id: 2, text: "Panyakra", isCorrect: true },
        { id: 3, text: "Pamingkal", isCorrect: false },
        { id: 4, text: "Panyiku", isCorrect: false },
      ],
    },
    {
      question: "Rarangken Pamaéh (°᮪) gunana pikeun...",
      aksara: "°᮪",
      answers: [
        {
          id: 1,
          text: "Ngaleungitkeun vokal bawaan “a” dina Ngalagena",
          isCorrect: true,
        },
        { id: 2, text: "Nambahkeun konsonan tungtung “ng”", isCorrect: false },
        { id: 3, text: "Ngarobah vokal jadi “o”", isCorrect: false },
        { id: 4, text: "Nambahkeun vokal “é”", isCorrect: false },
      ],
    },
    {
      question: "Kecap 'potret' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮕᮧᮒᮁᮦᮒ᮪", isCorrect: true },
        { id: 2, text: "ᮕᮧᮒᮦᮒ᮪", isCorrect: false },
        { id: 3, text: "ᮕᮧᮒᮨᮒ᮪", isCorrect: false },
        { id: 4, text: "ᮕᮧᮒᮢᮦᮒ᮪", isCorrect: false },
      ],
    },
    {
      question: "Huruf ᮘᮢᮧ dibaca...",
      aksara: "ᮘᮢᮧ",
      answers: [
        { id: 1, text: "bu", isCorrect: false },
        { id: 2, text: "boro", isCorrect: false },
        { id: 3, text: "bro", isCorrect: true },
        { id: 4, text: "bwar", isCorrect: false },
      ],
    },
    {
      question: "Kecap 'méméh' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮙᮤᮙᮤᮠ", isCorrect: false },
        { id: 2, text: "ᮙᮦᮙᮦᮠ", isCorrect: true },
        { id: 3, text: "ᮙᮨᮙᮨᮠ", isCorrect: false },
        { id: 4, text: "ᮙᮦᮙᮦᮀ", isCorrect: false },
      ],
    },
    {
      question:
        "Sora 'blang' (ᮘᮣᮀ) ditulis ku gabungan huruf ᮘ sareng rarangken...",
      aksara: "ᮘ",
      answers: [
        { id: 1, text: "Pamingkal sareng Panglayar", isCorrect: true },
        { id: 2, text: "Panyiku sareng Panyecek", isCorrect: false },
        { id: 3, text: "Pamingkal sareng Panyecek", isCorrect: false },
        { id: 4, text: "Panyakra sareng Panyecek", isCorrect: false },
      ],
    },
    {
      question: "Gabungan huruf ᮊ sareng rarangken Panolong (°ᮧ) dibaca...",
      aksara: "ᮊ°ᮧ",
      answers: [
        { id: 1, text: "ki", isCorrect: false },
        { id: 2, text: "ka", isCorrect: false },
        { id: 3, text: "ko", isCorrect: true },
        { id: 4, text: "ku", isCorrect: false },
      ],
    },
    {
      question: "Kecap 'opat' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮇᮕᮒᮀ", isCorrect: false },
        { id: 2, text: "ᮇᮕᮒ᮪", isCorrect: true },
        { id: 3, text: "ᮇᮕᮒᮁ", isCorrect: false },
        { id: 4, text: "ᮇᮕᮒ", isCorrect: false },
      ],
    },
    {
      question: "Sora 'drah' ditulis ku gabungan ᮓ sareng rarangken...",
      aksara: "ᮓ",
      answers: [
        { id: 1, text: "Panyakra sareng Pangwisad", isCorrect: true },
        { id: 2, text: "Panyiku sareng Pangwisad", isCorrect: false },
        { id: 3, text: "Panglayar sareng Panghulu", isCorrect: false },
        { id: 4, text: "Pamingkal sareng Pangwisad", isCorrect: false },
      ],
    },
    {
      question: "Huruf ᮞᮣᮦ dibaca...",
      aksara: "ᮞᮣᮦ",
      answers: [
        { id: 1, text: "syé", isCorrect: false },
        { id: 2, text: "sré", isCorrect: false },
        { id: 3, text: "slé", isCorrect: false },
        { id: 4, text: "swé", isCorrect: true },
      ],
    },
    {
      question: "Anu mana panulisan kecap “batok” anu bener?",
      aksara: "",
      answers: [
        { id: 1, text: "ᮘᮒᮧᮁ", isCorrect: false },
        { id: 2, text: "ᮘᮒᮧ", isCorrect: false },
        { id: 3, text: "ᮘᮒᮧᮀ", isCorrect: true },
        { id: 4, text: "ᮘᮒᮧᮊ᮪", isCorrect: false },
      ],
    },
    {
      question:
        "Rarangken Pangwisad (+h) disimpen di mana dina huruf ngalagena ….",
      aksara: "",
      answers: [
        { id: 1, text: "Di gigir katuhu", isCorrect: true },
        { id: 2, text: "Di luhur", isCorrect: false },
        { id: 3, text: "Di handap", isCorrect: false },
        { id: 4, text: "Di gigir kénca", isCorrect: false },
      ],
    },
    {
      question: "Kecap 'sakola' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮞᮊᮧᮜᮧ", isCorrect: false },
        { id: 2, text: "ᮞᮊᮤᮜ", isCorrect: false },
        { id: 3, text: "ᮞᮊᮨᮜ", isCorrect: false },
        { id: 4, text: "ᮞᮊᮧᮜ", isCorrect: true },
      ],
    },
    {
      question: "Huruf ᮌᮢ dibaca...",
      aksara: "ᮌᮢ",
      answers: [
        { id: 1, text: "ngru", isCorrect: false },
        { id: 2, text: "ngra", isCorrect: true },
        { id: 3, text: "ngar", isCorrect: false },
        { id: 4, text: "ngla", isCorrect: false },
      ],
    },
    {
      question: "Kecap 'gawé' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮍᮝ", isCorrect: false },
        { id: 2, text: "ᮍᮝᮁ", isCorrect: false },
        { id: 3, text: "ᮌᮝᮧ", isCorrect: true },
        { id: 4, text: "ᮍᮌᮣᮦ", isCorrect: false },
      ],
    },
    {
      question: "Pamingkal disimpen di mana dina huruf ngalagena?",
      aksara: "",
      answers: [
        { id: 1, text: "Di luhur", isCorrect: true },
        { id: 2, text: "Di gigir", isCorrect: false },
        { id: 3, text: "Di tungtung", isCorrect: false },
        { id: 4, text: "Di handap", isCorrect: false },
      ],
    },
    {
      question: "Sora 'kor' ditulis ku gabungan huruf ᮊ sareng rarangken...",
      aksara: "ᮊ",
      answers: [
        { id: 1, text: "Panolong sareng Panyecek", isCorrect: true },
        { id: 2, text: "Panéléng sareng Panglayar", isCorrect: false },
        { id: 3, text: "Panolong sareng Panglayar", isCorrect: false },
        { id: 4, text: "Panyuku sareng Panglayar", isCorrect: false },
      ],
    },
    {
      question: "Anu mana panulisan kecap 'papan' anu bener?",
      aksara: "",
      answers: [
        { id: 1, text: "ᮕᮕᮔ᮪", isCorrect: true },
        { id: 2, text: "ᮕᮕᮔ", isCorrect: false },
        { id: 3, text: "ᮕᮕᮔᮁ", isCorrect: false },
        { id: 4, text: "ᮕᮕᮔᮀ", isCorrect: false },
      ],
    },
    {
      question: "Huruf ᮓᮢᮦ dibaca...",
      aksara: "ᮓᮢᮦ",
      answers: [
        { id: 1, text: "dréh", isCorrect: false },
        { id: 2, text: "dyé", isCorrect: false },
        { id: 3, text: "dwé", isCorrect: false },
        { id: 4, text: "dré", isCorrect: true },
      ],
    },
    {
      question: "Anu mana panulisan kecap 'karét' anu bener?",
      aksara: "",
      answers: [
        { id: 1, text: "ᮊᮛᮦᮒ᮪", isCorrect: true },
        { id: 2, text: "ᮊᮛᮦᮒᮁ", isCorrect: false },
        { id: 3, text: "ᮊᮛᮦᮒ", isCorrect: false },
        { id: 4, text: "ᮊᮛᮨᮒ᮪", isCorrect: false },
      ],
    },
    {
      question: "Kecap 'lawang' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮜᮝ", isCorrect: false },
        { id: 2, text: "ᮜᮝᮀ", isCorrect: true },
        { id: 3, text: "ᮜᮝᮁ", isCorrect: false },
        { id: 4, text: "ᮜᮝᮠ", isCorrect: false },
      ],
    },
    {
      question: "Gabungan huruf ᮘᮣ dibaca...",
      aksara: "ᮘᮣ",
      answers: [
        { id: 1, text: "bra", isCorrect: true },
        { id: 2, text: "bwa", isCorrect: false },
        { id: 3, text: "bla", isCorrect: false },
        { id: 4, text: "bya", isCorrect: false },
      ],
    },
    {
      question: "Anu mana panulisan kecap 'parabot' anu bener?",
      aksara: "",
      answers: [
        { id: 1, text: "ᮕᮛᮘᮧ", isCorrect: false },
        { id: 2, text: "ᮕᮛᮘᮧᮠ᮪", isCorrect: false },
        { id: 3, text: "ᮕᮛᮘᮧᮒ", isCorrect: false },
        { id: 4, text: "ᮕᮛᮘᮧᮒ᮪", isCorrect: true },
      ],
    },
    {
      question: "Sora 'dih' ditulis ku gabungan huruf ᮓ sareng rarangken...",
      aksara: "ᮓ",
      answers: [
        { id: 1, text: "Panyuku sareng Pangwisad", isCorrect: true },
        { id: 2, text: "Pamepet sareng Pangwisad", isCorrect: false },
        { id: 3, text: "Panghulu sareng Pangwisad", isCorrect: false },
        { id: 4, text: "Panghulu sareng Panyecek", isCorrect: false },
      ],
    },
    {
      question: "Huruf ᮕᮢᮧᮊ᮪ dibaca...",
      aksara: "ᮕᮢᮧᮊ᮪",
      answers: [
        { id: 1, text: "purak", isCorrect: false },
        { id: 2, text: "prawak", isCorrect: false },
        { id: 3, text: "prawong", isCorrect: false },
        { id: 4, text: "prok", isCorrect: true },
      ],
    },
    {
      question: "Kecap 'gondok' ditulis...",
      aksara: "",
      answers: [
        { id: 1, text: "ᮍᮧᮔ᮪ᮓᮧᮀ", isCorrect: true },
        { id: 2, text: "ᮍᮔ᮪ᮓᮧᮊ", isCorrect: false },
        { id: 3, text: "ᮍᮧᮔ᮪ᮓᮧᮊ᮪", isCorrect: false },
        { id: 4, text: "ᮌᮧᮔ᮪ᮓᮧᮁ", isCorrect: false },
      ],
    },
    {
      question:
        "Rarangken Panyakra (°ᮢ), Pamingkal (°ᮡ), sareng Panyiku (ׂ ᮣ) miboga fungsi anu sarua, nyaéta salaku...",
      aksara: "",
      answers: [
        { id: 1, text: "Panggegel Tengah (Sisipan Konsonan)", isCorrect: true },
        {
          id: 2,
          text: "Panutup Konsonan (Konsonan Tungtung)",
          isCorrect: false,
        },
        { id: 3, text: "Aksara Swara (Vokal Mandiri)", isCorrect: false },
        { id: 4, text: "Panambah Vokal", isCorrect: false },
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
    localStorage.setItem("lastScoreLevel3", String(score));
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
        title="Belajar Huruf Lanjutan (Level 3)"
        level={3}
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
        level={3}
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
