import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Trophy,
  Clock,
  Target,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface Module {
  id: number;
  bab: number;
  title: string;
  description: string;
}

export default function LatihanPage() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const module = location.state?.module as Module;

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [timerActive, setTimerActive] = useState(true);

  // Sample questions
  useEffect(() => {
    const sampleQuestions: Question[] = [
      {
        id: 1,
        question:
          "Suku yang ada di indonesia yang menggunakan aksara Sunda adalah?",
        options: ["Jawa", "Sunda", "Bali", "Batak"],
        correctAnswer: 1,
        explanation:
          "Suku Sunda adalah suku yang ada di indonesia yang menggunakan aksara Sunda.",
      },
      {
        id: 2,
        question:
          "Pemerintah Daerah Tingkat I Jawa Barat telah mengeluarkan Peraturan Daerah (Perda) Nomor 6 tahun 1996 tentang Bahasa, Sastra, dan Aksara Sunda yaitu sebagai bentuk upaya?",
        options: [
          "Merusak Kebudayaan Sunda",
          "Mengabaikan Kebudayaan Sunda",
          "Melestarikan Kebudayaan Sunda",
          "Mennghilangkan Kebudayaan Sunda",
        ],
        correctAnswer: 2,
        explanation:
          "Aksara Sunda memiliki 7 aksara dasar yang disebut aksara ngalagena.",
      },
      {
        id: 3,
        question:
          "Metode apa yang digunakan dalam mengenalkan literasi aksara sunda?",
        options: [
          "Metode Ceramah",
          "Metode Loka",
          "Metode Diskusi",
          "Metode Tanya Jawab",
        ],
        correctAnswer: 1,
        explanation:
          "Metode Loka adalah metode yang digunakan dalam mengenalkan literasi aksara sunda.",
      },
      {
        id: 4,
        question: "Aksara Sunda berasal dari aksara?",
        options: ["Arab", "Latin", "Pallava", "Cina"],
        correctAnswer: 2,
        explanation:
          "Aksara Sunda berasal dari aksara Pallava yang dibawa oleh para pedagang dari India Selatan.",
      },
      {
        id: 5,
        question:
          "Pada masa kedudukan VOC aksara sunda diatur penggunaannya yaitu pada tahun?",
        options: ["1725 M", "1705 M", "1715 M", "1735 M"],
        correctAnswer: 1,
        explanation:
          "Pada masa kedudukan VOC aksara sunda diatur penggunaannya yaitu pada tahun 1705 M.",
      },
    ];
    setQuestions(sampleQuestions);
    setAnswers(new Array(sampleQuestions.length).fill(null));
  }, [moduleId]);

  // Timer
  useEffect(() => {
    let interval: number;
    if (timerActive && !isFinished) {
      interval = window.setInterval(() => {
        setTimeElapsed((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive, isFinished]);

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(answers[currentQuestion + 1]);
      setShowResult(false);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answers[currentQuestion - 1]);
      setShowResult(false);
    }
  };

  const handleCheckAnswer = () => {
    setShowResult(true);
  };

  const handleFinish = () => {
    setTimerActive(false);
    setIsFinished(true);
    const correctAnswers = answers.filter(
      (answer, index) => answer === questions[index].correctAnswer
    ).length;
    setScore(Math.round((correctAnswers / questions.length) * 100));
  };

  const handleRetry = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswers(new Array(questions.length).fill(null));
    setIsFinished(false);
    setTimeElapsed(0);
    setTimerActive(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-green-100";
    if (score >= 60) return "bg-yellow-100";
    return "bg-red-100";
  };

  if (!module) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Module tidak ditemukan</p>
          <button
            onClick={() => navigate("/learning")}
            className="px-6 py-3 bg-cyan-500 text-white rounded-xl hover:bg-cyan-600 transition"
          >
            Kembali ke Learning
          </button>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading soal latihan...</p>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <>
      <Sidebar />
      <div className="flex-1 ml-0 md:ml-64 transition-all duration-300">
        <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-50 py-8 px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="bg-gradient-to-r from-cyan-500 to-teal-500 rounded-3xl shadow-2xl p-6 mb-8">
              <button
                onClick={() => navigate("/learning")}
                className="flex items-center gap-2 text-white/90 hover:text-white mb-4 transition"
              >
                <ArrowLeft className="w-5 h-5" />
                Kembali
              </button>
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">
                    Latihan Soal
                  </h1>
                  <p className="text-white/90 text-lg">
                    {module.title} - BAB {module.bab}
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
                    <div className="flex items-center gap-2 text-white">
                      <Clock className="w-5 h-5" />
                      <span className="text-xl font-bold">
                        {formatTime(timeElapsed)}
                      </span>
                    </div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
                    <div className="flex items-center gap-2 text-white">
                      <Target className="w-5 h-5" />
                      <span className="text-xl font-bold">
                        {currentQuestion + 1}/{questions.length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-6">
                <div className="w-full h-3 bg-white/30 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>

            {!isFinished ? (
              <>
                {/* Question Card */}
                <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
                  <div className="mb-6">
                    <span className="inline-block px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm font-semibold mb-4">
                      Soal {currentQuestion + 1}
                    </span>
                    <h2 className="text-2xl font-bold text-gray-800 leading-relaxed">
                      {currentQ.question}
                    </h2>
                  </div>

                  {/* Options */}
                  <div className="space-y-3">
                    {currentQ.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswerSelect(index)}
                        disabled={showResult}
                        className={`w-full p-4 rounded-xl border-2 transition-all text-left font-medium ${
                          showResult
                            ? index === currentQ.correctAnswer
                              ? "border-green-500 bg-green-50 text-green-700"
                              : index === selectedAnswer
                              ? "border-red-500 bg-red-50 text-red-700"
                              : "border-gray-200 bg-gray-50 text-gray-500"
                            : selectedAnswer === index
                            ? "border-cyan-500 bg-cyan-50 text-cyan-700"
                            : "border-gray-200 hover:border-cyan-300 hover:bg-cyan-50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                              showResult
                                ? index === currentQ.correctAnswer
                                  ? "bg-green-500 text-white"
                                  : index === selectedAnswer
                                  ? "bg-red-500 text-white"
                                  : "bg-gray-300 text-gray-600"
                                : selectedAnswer === index
                                ? "bg-cyan-500 text-white"
                                : "bg-gray-200 text-gray-600"
                            }`}
                          >
                            {String.fromCharCode(65 + index)}
                          </span>
                          <span>{option}</span>
                          {showResult && index === currentQ.correctAnswer && (
                            <CheckCircle2 className="w-6 h-6 text-green-500 ml-auto" />
                          )}
                          {showResult &&
                            index === selectedAnswer &&
                            index !== currentQ.correctAnswer && (
                              <XCircle className="w-6 h-6 text-red-500 ml-auto" />
                            )}
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Explanation */}
                  {showResult && (
                    <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-lg">
                      <p className="text-sm font-semibold text-blue-700 mb-1">
                        Penjelasan:
                      </p>
                      <p className="text-blue-600">{currentQ.explanation}</p>
                    </div>
                  )}
                </div>

                {/* Navigation */}
                <div className="flex gap-3">
                  <button
                    onClick={handlePrevious}
                    disabled={currentQuestion === 0}
                    className="px-6 py-3 bg-white text-gray-700 rounded-xl font-semibold border-2 border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    Sebelumnya
                  </button>

                  {!showResult ? (
                    <button
                      onClick={handleCheckAnswer}
                      disabled={selectedAnswer === null}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-xl font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                      Cek Jawaban
                    </button>
                  ) : currentQuestion < questions.length - 1 ? (
                    <button
                      onClick={handleNext}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-xl font-semibold hover:shadow-lg transition"
                    >
                      Soal Selanjutnya
                    </button>
                  ) : (
                    <button
                      onClick={handleFinish}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold hover:shadow-lg transition flex items-center justify-center gap-2"
                    >
                      <Trophy className="w-5 h-5" />
                      Selesai
                    </button>
                  )}
                </div>

                {/* Question Navigation */}
                <div className="mt-6 bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="font-semibold text-gray-700 mb-3">
                    Navigasi Soal
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {questions.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setCurrentQuestion(index);
                          setSelectedAnswer(answers[index]);
                          setShowResult(false);
                        }}
                        className={`w-12 h-12 rounded-lg font-semibold transition ${
                          index === currentQuestion
                            ? "bg-cyan-500 text-white"
                            : answers[index] !== null
                            ? "bg-green-100 text-green-700 border-2 border-green-500"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {index + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              /* Result Card */
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                <div className="mb-6">
                  <Trophy
                    className={`w-24 h-24 mx-auto mb-4 ${getScoreColor(score)}`}
                  />
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    Latihan Selesai!
                  </h2>
                  <p className="text-gray-600">
                    Selamat! Anda telah menyelesaikan semua soal latihan.
                  </p>
                </div>

                {/* Score */}
                <div
                  className={`inline-block px-12 py-6 ${getScoreBg(
                    score
                  )} rounded-2xl mb-6`}
                >
                  <p className="text-sm text-gray-600 mb-1">Nilai Anda</p>
                  <p className={`text-6xl font-bold ${getScoreColor(score)}`}>
                    {score}
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-sm text-gray-600 mb-1">Total Soal</p>
                    <p className="text-2xl font-bold text-gray-800">
                      {questions.length}
                    </p>
                  </div>
                  <div className="bg-green-50 rounded-xl p-4">
                    <p className="text-sm text-gray-600 mb-1">Benar</p>
                    <p className="text-2xl font-bold text-green-600">
                      {
                        answers.filter(
                          (answer, index) =>
                            answer === questions[index].correctAnswer
                        ).length
                      }
                    </p>
                  </div>
                  <div className="bg-red-50 rounded-xl p-4">
                    <p className="text-sm text-gray-600 mb-1">Salah</p>
                    <p className="text-2xl font-bold text-red-600">
                      {
                        answers.filter(
                          (answer, index) =>
                            answer !== questions[index].correctAnswer
                        ).length
                      }
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button
                    onClick={handleRetry}
                    className="flex-1 px-6 py-3 bg-white text-cyan-600 border-2 border-cyan-500 rounded-xl font-semibold hover:bg-cyan-50 transition flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-5 h-5" />
                    Ulangi Latihan
                  </button>
                  <button
                    onClick={() => navigate("/learning")}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-xl font-semibold hover:shadow-lg transition"
                  >
                    Kembali ke Learning
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
