import React, { useState, useEffect } from "react";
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


  // Writing exercise data for Bab 2
  const writingExercises = [
  const { moduleId } = useParams<{ moduleId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const module = location.state?.module as Module;
    {
      char: "ᮊ",
      name: "ka",
      videoUrl: "/assets/video/Ngalagena/KA.mp4",
      instruction:
        "Tulis huruf 'ka' (ᮊ) dengan mengikuti urutan goresan yang benar.",
    },
    {
      char: "ᮌ",
      name: "ga",
      videoUrl: "/assets/video/Ngalagena/GA.mp4",
      instruction:
        "Tulis huruf 'ga' (ᮌ) dengan mengikuti urutan goresan yang benar.",
    },
    {
      char: "ᮍ",
      name: "nga",
      videoUrl: "/assets/video/Ngalagena/NGA.mp4",
      instruction: "Tulis huruf 'nga' (ᮍ) dengan hati-hati mengikuti panduan.",
    },
    {
      char: "ᮘ",
      name: "ba",
      videoUrl: "/assets/video/Ngalagena/BA.mp4",
      instruction: "Tulis huruf 'ba' (ᮘ) dengan hati-hati mengikuti panduan.",
    },
    {
      char: "ᮕ",
      name: "pa",
      videoUrl: "/assets/video/Ngalagena/PA.mp4",
      instruction: "Tulis huruf 'pa' (ᮕ) dengan bentuk yang rapi.",
    },
    {
      char: "ᮙ",
      name: "ma",
      videoUrl: "/assets/video/Ngalagena/MA.mp4",
      instruction: "Tulis huruf 'ma' (ᮙ) dengan proporsi yang seimbang.",
    },
    {
      char: "ᮚ",
      name: "nya",
      videoUrl: "/assets/video/Ngalagena/NYA.mp4",
      instruction: "Tulis huruf 'nya' (ᮚ) dengan stroke order yang tepat.",
    },
    {
      char: "ᮏ",
      name: "ja",
      videoUrl: "/assets/video/Ngalagena/JA.mp4",
      instruction: "Tulis huruf 'ja' (ᮏ) dengan garis yang tegas.",
    },
  ];

  // Writing exercise states
  const [writingIndex, setWritingIndex] = useState(0);
  const [writingScores, setWritingScores] = useState<number[]>([]);
  const [writingFinished, setWritingFinished] = useState(false);
  const [penSize, setPenSize] = useState(2);
  const [showWritingFeedback, setShowWritingFeedback] = useState<string>("");
  const [writingStartTime] = useState(Date.now());

  // Helper for canvas
  const canvasRefs = writingExercises.map(() =>
    React.createRef<HTMLCanvasElement>()
  );
  const gridRefs = writingExercises.map(() =>
    React.createRef<HTMLCanvasElement>()
  );

  // Draw grid on canvas
  useEffect(() => {
    if (module?.bab !== 2) return;
    const gridCanvas = gridRefs[writingIndex].current;
    if (!gridCanvas) return;
    const ctx = gridCanvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, gridCanvas.width, gridCanvas.height);
    // Fine grid
    ctx.strokeStyle = "rgba(32, 147, 164, 0.15)";
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= gridCanvas.width; x += 15) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, gridCanvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= gridCanvas.height; y += 15) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(gridCanvas.width, y);
      ctx.stroke();
    }
    // Major grid
    ctx.strokeStyle = "rgba(32, 147, 164, 0.25)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= gridCanvas.width; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, gridCanvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= gridCanvas.height; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(gridCanvas.width, y);
      ctx.stroke();
    }
    // Center lines
    ctx.strokeStyle = "rgba(32, 147, 164, 0.4)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gridCanvas.width / 2, 0);
    ctx.lineTo(gridCanvas.width / 2, gridCanvas.height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, gridCanvas.height / 2);
    ctx.lineTo(gridCanvas.width, gridCanvas.height / 2);
    ctx.stroke();
    // Baselines
    ctx.strokeStyle = "rgba(255, 193, 7, 0.5)";
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 3]);
    ctx.beginPath();
    ctx.moveTo(0, gridCanvas.height * 0.2);
    ctx.lineTo(gridCanvas.width, gridCanvas.height * 0.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, gridCanvas.height * 0.7);
    ctx.lineTo(gridCanvas.width, gridCanvas.height * 0.7);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, gridCanvas.height * 0.85);
    ctx.lineTo(gridCanvas.width, gridCanvas.height * 0.85);
    ctx.stroke();
    ctx.setLineDash([]);
  }, [writingIndex, module]);

  // Canvas drawing logic
  const handleCanvasDraw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRefs[writingIndex].current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (e.buttons !== 1) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.lineWidth = penSize;
    ctx.strokeStyle = "#20a5b8";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (!ctx.__drawing) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.__drawing = true;
    } else {
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
    }
  };
  const handleCanvasUp = () => {
    const canvas = canvasRefs[writingIndex].current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.__drawing = false;
    ctx.beginPath();
  };
  const handleClearCanvas = () => {
    const canvas = canvasRefs[writingIndex].current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setShowWritingFeedback("");
  };

  // Evaluate writing (simple: check if canvas has content)
  const handleEvaluateWriting = () => {
    const canvas = canvasRefs[writingIndex].current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let hasContent = false;
    for (let i = 0; i < imageData.data.length; i += 4) {
      if (imageData.data[i + 3] > 0) {
        hasContent = true;
        break;
      }
    }
    if (!hasContent) {
      setShowWritingFeedback("Silakan tulis huruf di area yang disediakan.");
      return;
    }
    // Simulate score
    const score = Math.round(Math.random() * 30 + 70); // 70-100
    setShowWritingFeedback(
      score >= 85 ? `Bagus! (${score}%)` : `Perlu latihan. (${score}%)`
    );
    const newScores = [...writingScores];
    newScores[writingIndex] = score;
    setWritingScores(newScores);
  };

  // Navigation
  const handleNextWriting = () => {
    if (writingIndex < writingExercises.length - 1) {
      setWritingIndex(writingIndex + 1);
      setShowWritingFeedback("");
    } else {
      setWritingFinished(true);
    }
  };
  const handlePrevWriting = () => {
    if (writingIndex > 0) {
      setWritingIndex(writingIndex - 1);
      setShowWritingFeedback("");
    }
  };
  const handlePenSize = (size: number) => setPenSize(size);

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

  // Writing Exercise Mode for Bab 2
  if (module.bab === 2) {
    const progress = ((writingIndex + 1) / writingExercises.length) * 100;
    const finished = writingFinished;
    const goodCount = writingScores.filter((s) => s >= 85).length;
    const needsPracticeCount = writingScores.filter((s) => s < 85).length;
    const accuracy =
      writingScores.length > 0
        ? Math.round(
            writingScores.reduce((a, b) => a + b, 0) / writingScores.length
          )
        : 0;
    const timeTaken = Math.floor((Date.now() - writingStartTime) / 1000);
    const minutes = Math.floor(timeTaken / 60);
    const seconds = timeTaken % 60;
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
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">
                    Latihan Menulis Aksara Sunda
                  </h1>
                  <p className="text-white/90 text-lg">
                    {module.title} - BAB {module.bab}
                  </p>
                </div>
                <div className="mt-6">
                  <div className="w-full h-3 bg-white/30 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>

              {!finished ? (
                <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
                  <div className="mb-6">
                    <span className="inline-block px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm font-semibold mb-4">
                      Huruf {writingIndex + 1} dari {writingExercises.length}
                    </span>
                    <h2 className="text-2xl font-bold text-gray-800 leading-relaxed mb-2">
                      {writingExercises[writingIndex].instruction}
                    </h2>
                  </div>
                  {/* Video Guide */}
                  <div className="target-aksara flex justify-center mb-6">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="rounded-lg max-w-xs"
                    >
                      <source
                        src={writingExercises[writingIndex].videoUrl}
                        type="video/mp4"
                      />
                      Browser Anda tidak mendukung video.
                    </video>
                  </div>
                  {/* Writing Tools */}
                  <div className="writing-tools flex gap-2 mb-4 justify-center">
                    <button
                      className={`tool-btn ${penSize === 2 ? "active" : ""}`}
                      onClick={() => handlePenSize(2)}
                    >
                      Tipis
                    </button>
                    <button
                      className={`tool-btn ${penSize === 4 ? "active" : ""}`}
                      onClick={() => handlePenSize(4)}
                    >
                      Sedang
                    </button>
                    <button
                      className={`tool-btn ${penSize === 6 ? "active" : ""}`}
                      onClick={() => handlePenSize(6)}
                    >
                      Tebal
                    </button>
                    <button className="tool-btn" onClick={handleClearCanvas}>
                      Hapus
                    </button>
                  </div>
                  {/* Writing Area */}
                  <div
                    className="writing-area relative mb-4"
                    style={{ minHeight: 220 }}
                  >
                    <canvas
                      ref={gridRefs[writingIndex]}
                      width={320}
                      height={200}
                      className="grid-canvas absolute top-0 left-0 w-full h-full pointer-events-none"
                      style={{ opacity: 0.3, borderRadius: 8 }}
                    />
                    <canvas
                      ref={canvasRefs[writingIndex]}
                      width={320}
                      height={200}
                      className="writing-canvas relative z-10 w-full h-full"
                      style={{
                        background: "transparent",
                        borderRadius: 8,
                        border: "1px solid #eee",
                      }}
                      onMouseDown={(e) => handleCanvasDraw(e)}
                      onMouseMove={(e) => handleCanvasDraw(e)}
                      onMouseUp={handleCanvasUp}
                      onMouseLeave={handleCanvasUp}
                    />
                  </div>
                  {/* Feedback */}
                  {showWritingFeedback && (
                    <div
                      className={`feedback ${
                        showWritingFeedback.includes("Bagus")
                          ? "good"
                          : "needs-practice"
                      } p-4 rounded-lg mb-4 text-center font-semibold`}
                    >
                      {showWritingFeedback}
                    </div>
                  )}
                  {/* Controls */}
                  <div className="controls flex justify-between items-center mt-4">
                    <button
                      className="btn btn-secondary px-6 py-3 rounded-xl font-semibold bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200 transition"
                      onClick={handlePrevWriting}
                      disabled={writingIndex === 0}
                    >
                      Sebelumnya
                    </button>
                    <div className="flex gap-2">
                      <button
                        className="btn btn-secondary px-6 py-3 rounded-xl font-semibold bg-cyan-50 text-cyan-700 border border-cyan-300 hover:bg-cyan-100 transition"
                        onClick={handleEvaluateWriting}
                      >
                        Evaluasi
                      </button>
                      <button
                        className="btn btn-primary px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-teal-500 text-white hover:shadow-lg transition"
                        onClick={handleNextWriting}
                      >
                        {writingIndex === writingExercises.length - 1
                          ? "Selesai"
                          : "Selanjutnya"}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    🎉 Level 2 Selesai!
                  </h2>
                  <div className="score-display text-6xl font-bold text-cyan-600 mb-4">
                    {accuracy}/100
                  </div>
                  <div className="result-message text-lg text-gray-700 mb-6">
                    {accuracy >= 90
                      ? "🌟 Luar biasa! Anda sangat menguasai teknik menulis aksara Sunda!"
                      : accuracy >= 80
                      ? "👏 Bagus! Anda sudah menguasai dasar-dasar menulis aksara Sunda."
                      : accuracy >= 70
                      ? "👍 Cukup baik! Terus berlatih untuk memperbaiki teknik menulis Anda."
                      : "💪 Jangan menyerah! Latihan rutin akan membantu Anda menguasai penulisan aksara Sunda."}
                  </div>
                  <div className="stats-grid grid grid-cols-2 gap-4 mb-8">
                    <div className="stat-item bg-cyan-50 p-4 rounded-xl">
                      <div className="stat-number text-2xl font-bold text-cyan-600 mb-1">
                        {goodCount}
                      </div>
                      <div className="stat-label text-gray-700">
                        Tulisan Baik
                      </div>
                    </div>
                    <div className="stat-item bg-yellow-50 p-4 rounded-xl">
                      <div className="stat-number text-2xl font-bold text-yellow-600 mb-1">
                        {needsPracticeCount}
                      </div>
                      <div className="stat-label text-gray-700">
                        Perlu Latihan
                      </div>
                    </div>
                    <div className="stat-item bg-gray-50 p-4 rounded-xl col-span-2">
                      <div className="stat-number text-2xl font-bold text-gray-800 mb-1">
                        {minutes}:{seconds.toString().padStart(2, "0")}
                      </div>
                      <div className="stat-label text-gray-700">Waktu</div>
                    </div>
                  </div>
                  <div className="controls flex gap-3 mt-6">
                    <button
                      className="btn btn-secondary px-6 py-3 rounded-xl font-semibold bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200 transition"
                      onClick={() => {
                        setWritingIndex(0);
                        setWritingScores([]);
                        setWritingFinished(false);
                        setShowWritingFeedback("");
                      }}
                    >
                      Ulangi Latihan
                    </button>
                    <button
                      className="btn btn-primary px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-teal-500 text-white hover:shadow-lg transition"
                      onClick={() => navigate("/learning")}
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
