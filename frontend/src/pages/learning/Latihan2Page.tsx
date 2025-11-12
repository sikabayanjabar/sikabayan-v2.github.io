import { useRef, useState, useEffect } from "react";
import { Clock, Target } from "lucide-react";

const writingExercises = [
  {
    char: "ᮊ",
    name: "ka",
    instruction:
      "Tulis huruf 'ka' (ᮊ) dengan mengikuti urutan goresan yang benar.",
    video: "/assets/video/Ngalagena/KA.mp4",
  },
  {
    char: "ᮘ",
    name: "ba",
    instruction: "Tulis huruf 'ba' (ᮘ) dengan hati-hati mengikuti panduan.",
    video: "/assets/video/Ngalagena/BA.mp4",
  },
  {
    char: "ᮔ",
    name: "na",
    instruction: "Tulis huruf 'na' (ᮔ) dengan stroke order yang tepat.",
    video: "/assets/video/Ngalagena/NA.mp4",
  },
  {
    char: "ᮞ",
    name: "sa",
    instruction: "Tulis huruf 'sa' (ᮞ) dengan bentuk yang proporsional.",
    video: "/assets/video/Ngalagena/SA.mp4",
  },
  {
    char: "ᮛ",
    name: "ra",
    instruction: "Tulis huruf 'ra' (ᮛ) dengan lengkungan yang halus.",
    video: "/assets/video/Ngalagena/RA.mp4",
  },
  {
    char: "ᮓ",
    name: "da",
    instruction: "Tulis huruf 'da' (ᮓ) dengan garis yang tegas.",
    video: "/assets/video/Ngalagena/DA.mp4",
  },
  {
    char: "ᮜ",
    name: "la",
    instruction: "Tulis huruf 'la' (ᮜ) dengan proporsi yang seimbang.",
    video: "/assets/video/Ngalagena/LA.mp4",
  },
  {
    char: "ᮕ",
    name: "pa",
    instruction: "Tulis huruf 'pa' (ᮕ) dengan bentuk yang rapi.",
    video: "/assets/video/Ngalagena/PA.mp4",
  },
];

export default function Latihan2Page() {
  const [current, setCurrent] = useState(0);
  const [penSize, setPenSize] = useState(4);
  const [showGrid, setShowGrid] = useState(true);
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("");
  const [timeElapsed, setTimeElapsed] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gridRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let interval: number;
    interval = window.setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Draw grid
  useEffect(() => {
    const gridCanvas = gridRef.current;
    if (!gridCanvas) return;
    const ctx = gridCanvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, gridCanvas.width, gridCanvas.height);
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
    // Garis bantu horizontal sesuai gambar referensi:
    // Atas (solid merah)
    ctx.strokeStyle = "#d32f2f";
    ctx.lineWidth = 2.5;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(0, 20); // 20px dari atas
    ctx.lineTo(gridCanvas.width, 20);
    ctx.stroke();

    // Tengah (putus-putus merah)
    ctx.strokeStyle = "#d32f2f";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(0, gridCanvas.height / 2);
    ctx.lineTo(gridCanvas.width, gridCanvas.height / 2);
    ctx.stroke();

    // Bawah (solid merah)
    ctx.strokeStyle = "#d32f2f";
    ctx.lineWidth = 2.5;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(0, gridCanvas.height - 20); // 20px dari bawah
    ctx.lineTo(gridCanvas.width, gridCanvas.height - 20);
    ctx.stroke();
  }, [showGrid, current]);

  // Drawing logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let drawing = false;
    let lastX = 0;
    let lastY = 0;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = penSize;
    ctx.strokeStyle = "#2093a4";

    function start(e: MouseEvent | TouchEvent) {
      if (!canvas || !ctx) return;
      drawing = true;
      const rect = canvas.getBoundingClientRect();
      if ("touches" in e && e.touches.length > 0) {
        lastX = e.touches[0].clientX - rect.left;
        lastY = e.touches[0].clientY - rect.top;
      } else {
        lastX = (e as MouseEvent).clientX - rect.left;
        lastY = (e as MouseEvent).clientY - rect.top;
      }
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
    }
    function move(e: MouseEvent | TouchEvent) {
      if (!drawing || !canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      let x, y;
      if ("touches" in e && e.touches.length > 0) {
        x = e.touches[0].clientX - rect.left;
        y = e.touches[0].clientY - rect.top;
      } else {
        x = (e as MouseEvent).clientX - rect.left;
        y = (e as MouseEvent).clientY - rect.top;
      }
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
    }
    function stop() {
      if (!ctx) return;
      drawing = false;
      ctx.beginPath();
    }
    canvas.addEventListener("mousedown", start as EventListener);
    canvas.addEventListener("mousemove", move as EventListener);
    canvas.addEventListener("mouseup", stop as EventListener);
    canvas.addEventListener("mouseout", stop as EventListener);
    canvas.addEventListener("touchstart", start as EventListener);
    canvas.addEventListener("touchmove", move as EventListener);
    canvas.addEventListener("touchend", stop as EventListener);
    return () => {
      canvas.removeEventListener("mousedown", start as EventListener);
      canvas.removeEventListener("mousemove", move as EventListener);
      canvas.removeEventListener("mouseup", stop as EventListener);
      canvas.removeEventListener("mouseout", stop as EventListener);
      canvas.removeEventListener("touchstart", start as EventListener);
      canvas.removeEventListener("touchmove", move as EventListener);
      canvas.removeEventListener("touchend", stop as EventListener);
    };
  }, [current, penSize]);

  function handleClearCanvas() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setFeedback("");
    setFeedbackType("");
  }

  function handlePenSize(size: number) {
    setPenSize(size);
  }

  function handleGridToggle() {
    setShowGrid((v) => !v);
  }

  function handleEvaluate() {
    const canvas = canvasRef.current;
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
      setFeedbackType("needs-practice");
      setFeedback("Silakan tulis huruf di area yang disediakan.");
      return;
    }

    // Pilih gambar referensi sesuai nomor latihan
    let refSrc = `/assets/reference/gambar-${current + 1}.png`;
    // Fallback jika gambar tidak ada (hanya gambar-1.png dan gambar-2.png tersedia)
    if (current + 1 > 2) {
      refSrc = `/assets/reference/gambar-1.png`;
    }
    const refImg = new window.Image();
    refImg.src = refSrc;
    refImg.onload = () => {
      // Draw reference image to hidden canvas
      const refCanvas = document.createElement("canvas");
      refCanvas.width = canvas.width;
      refCanvas.height = canvas.height;
      const refCtx = refCanvas.getContext("2d");
      if (!refCtx) return;
      refCtx.drawImage(refImg, 0, 0, refCanvas.width, refCanvas.height);
      const refData = refCtx.getImageData(
        0,
        0,
        refCanvas.width,
        refCanvas.height
      );

      // Algoritma evaluasi: bandingkan overlap pixel alpha
      let match = 0;
      let total = 0;
      for (let i = 0; i < imageData.data.length; i += 4) {
        // Hitung total pixel referensi yang non-transparent
        if (refData.data[i + 3] > 0) {
          total++;
          // Hitung pixel user yang juga non-transparent di posisi yang sama
          if (imageData.data[i + 3] > 0) {
            match++;
          }
        }
      }
      const accuracy = total > 0 ? (match / total) * 100 : 0;
      // Limit score range to 50-90
      let limitedScore = Math.max(50, Math.min(90, Math.round(accuracy)));
      if (limitedScore >= 85) {
        setFeedbackType("good");
        setFeedback(
          `Bagus sekali! Tulisan Anda sangat mirip dengan contoh. (${limitedScore}%)`
        );
      } else {
        setFeedbackType("needs-practice");
        setFeedback(
          `Cukup baik, tetapi masih perlu latihan. Perhatikan bentuk dan proporsi huruf. (${limitedScore}%)`
        );
      }
    };
  }

  function handleNext() {
    setCurrent((prev) =>
      prev < writingExercises.length - 1 ? prev + 1 : prev
    );
    setFeedback("");
    setFeedbackType("");
    handleClearCanvas();
  }

  // Responsive canvas size
  useEffect(() => {
    function resizeCanvas() {
      if (canvasRef.current) {
        canvasRef.current.width = 320;
        canvasRef.current.height = 200;
      }
      if (gridRef.current) {
        gridRef.current.width = 320;
        gridRef.current.height = 200;
      }
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [current]);

  const exercise = writingExercises[current];
  const progress = ((current + 1) / writingExercises.length) * 100;

  function formatTime(seconds: number) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-50 py-8 px-4 md:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-500 to-teal-500 rounded-3xl shadow-2xl p-6 mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Latihan Menulis Aksara Sunda
              </h1>
              <p className="text-white/90 text-lg">
                Latihan Ngalagena - Level 2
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
                    {current + 1}/{writingExercises.length}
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

        {/* Exercise Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm font-semibold mb-4">
              Latihan {current + 1} dari {writingExercises.length}
            </span>
            <h2 className="text-2xl font-bold text-gray-800 leading-relaxed">
              {exercise.instruction}
            </h2>
          </div>
          {/* Video MP4 */}
          <div className="video-container mb-6 flex justify-center">
            <video
              key={current}
              width="320"
              height="180"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src={exercise.video} type="video/mp4" />
              Browser Anda tidak mendukung video.
            </video>
          </div>
          <div className="writing-tools flex gap-2 mb-4 justify-center flex-wrap">
            <button
              className={`tool-btn px-4 py-2 rounded border ${
                penSize === 2
                  ? "bg-cyan-100 border-cyan-500 text-cyan-700"
                  : "bg-white/10 border-white/20 text-gray-700"
              }`}
              onClick={() => handlePenSize(2)}
            >
              Tipis
            </button>
            <button
              className={`tool-btn px-4 py-2 rounded border ${
                penSize === 4
                  ? "bg-cyan-100 border-cyan-500 text-cyan-700"
                  : "bg-white/10 border-white/20 text-gray-700"
              }`}
              onClick={() => handlePenSize(4)}
            >
              Sedang
            </button>
            <button
              className={`tool-btn px-4 py-2 rounded border ${
                penSize === 6
                  ? "bg-cyan-100 border-cyan-500 text-cyan-700"
                  : "bg-white/10 border-white/20 text-gray-700"
              }`}
              onClick={() => handlePenSize(6)}
            >
              Tebal
            </button>
            <button
              className={`tool-btn px-4 py-2 rounded border ${
                showGrid
                  ? "bg-cyan-100 border-cyan-500 text-cyan-700"
                  : "bg-white/10 border-white/20 text-gray-700"
              }`}
              onClick={handleGridToggle}
            >
              Grid
            </button>
            <button
              className="tool-btn px-4 py-2 rounded border bg-white/10 border-white/20 text-gray-700"
              onClick={handleClearCanvas}
            >
              Hapus
            </button>
          </div>
          <div className="writing-area bg-white/5 border-2 border-white/20 rounded p-8 my-8 min-h-[200px] relative overflow-hidden">
            <canvas
              ref={gridRef}
              width={320}
              height={200}
              className="grid-canvas absolute top-0 left-0 w-full h-full pointer-events-none z-1"
              style={{ opacity: showGrid ? 0.3 : 0, borderRadius: 8 }}
            />
            <canvas
              ref={canvasRef}
              width={320}
              height={200}
              className="writing-canvas relative z-10 w-full h-full"
              style={{
                background: "transparent",
                borderRadius: 8,
                border: "3px solid #2093a4",
                boxShadow: "0 0 0 2px #fff, 0 2px 8px rgba(32,147,164,0.10)",
              }}
            />
          </div>
          {feedback && (
            <div
              className={`feedback mt-4 p-4 rounded text-center font-semibold ${
                feedbackType === "good"
                  ? "bg-green-100 border border-green-400 text-green-700"
                  : "bg-yellow-100 border border-yellow-400 text-yellow-700"
              }`}
            >
              {feedback}
            </div>
          )}
          <div className="flex gap-3 mt-8">
            <button
              className="px-6 py-3 bg-white text-gray-700 rounded-xl font-semibold border-2 border-gray-300 hover:bg-gray-50 transition"
              onClick={handleClearCanvas}
            >
              Clear Canvas
            </button>
            <button
              className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-xl font-semibold hover:shadow-lg transition"
              onClick={handleEvaluate}
            >
              Evaluasi
            </button>
            <button
              className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-xl font-semibold hover:shadow-lg transition"
              onClick={handleNext}
              disabled={current === writingExercises.length - 1}
            >
              Selanjutnya
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
