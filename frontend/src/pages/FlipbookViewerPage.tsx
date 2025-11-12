import { useState, useEffect } from "react";
import { useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
  Maximize,
  Minimize,
} from "lucide-react";

export default function FlipbookViewerPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [isCurling, setIsCurling] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [pdfDoc, setPdfDoc] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  const filename = searchParams.get("file") || "";
  const title = searchParams.get("title") || "Buku Digital";

  useEffect(() => {
    if (!filename) {
      navigate("/story-book");
      return;
    }

    loadPDF();
  }, [filename]);

  useEffect(() => {
    if (pdfDoc) {
      renderPage(currentPage);
    }
  }, [currentPage, pdfDoc, zoom]);

  // Flipbook-classic page turn effect
  const triggerPageFlipbook = () => {
    setIsCurling(true);
    setTimeout(() => setIsCurling(false), 1200);
  };

  // Add flipbook-classic half-page CSS
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .flipbook-canvas-wrapper {
        position: relative;
        display: flex;
        width: 100%;
        justify-content: center;
        align-items: center;
      }
      .flipbook-canvas-half {
        position: absolute;
        top: 0;
        left: 0;
        width: 50%;
        height: 100%;
        overflow: hidden;
        pointer-events: none;
      }
      .page-flipbook-half {
        transform-origin: left center;
        transform: perspective(1200px) rotateY(-120deg) scale(0.98);
        box-shadow: -40px 0 60px -20px rgba(0,0,0,0.25);
        transition: transform 1.2s cubic-bezier(0.22, 0.61, 0.36, 1), box-shadow 1.2s cubic-bezier(0.22, 0.61, 0.36, 1);
      }
      .page-flipbook-half-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle at left 60%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.08) 60%, rgba(255,255,255,0.0) 100%);
        border-top-left-radius: 0.75rem;
        border-bottom-left-radius: 0.75rem;
        box-shadow: -40px 0 60px -20px rgba(0,0,0,0.18);
        animation: flipbookHalfFade 1.2s cubic-bezier(0.22, 0.61, 0.36, 1);
        pointer-events: none;
      }
      @keyframes flipbookHalfFade {
        0% { opacity: 0.7; }
        100% { opacity: 0; }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const loadPDF = async () => {
    setLoading(true);
    setError("");

    try {
      // @ts-ignore - PDF.js global
      const pdfjsLib = window.pdfjsLib;
      if (!pdfjsLib) {
        console.error("PDF.js library not loaded");
        setError("PDF.js library belum dimuat. Silakan refresh halaman.");
        setLoading(false);
        return;
      }

      // Try multiple path variations
      const possiblePaths = [
        `/assets/materials/story-book/${filename}`,
        `${window.location.origin}/assets/materials/story-book/${filename}`,
      ];

      console.log("Attempting to load PDF:", filename);
      console.log("Trying paths:", possiblePaths);

      let pdf = null;
      let lastError = null;

      for (const pdfPath of possiblePaths) {
        try {
          console.log("Trying path:", pdfPath);

          // Fetch PDF as ArrayBuffer to prevent IDM from intercepting
          const response = await fetch(pdfPath, {
            method: "GET",
            headers: {
              Accept: "application/pdf",
              "Cache-Control": "no-cache",
            },
            // Important: tell browser not to use download manager
            mode: "cors",
            credentials: "same-origin",
          });

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          // Get PDF as ArrayBuffer
          const arrayBuffer = await response.arrayBuffer();
          console.log(
            "PDF fetched successfully, size:",
            arrayBuffer.byteLength,
            "bytes"
          );

          // Load PDF from ArrayBuffer
          const loadingTask = pdfjsLib.getDocument({
            data: arrayBuffer,
            cMapUrl: "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.10.111/cmaps/",
            cMapPacked: true,
          });

          pdf = await loadingTask.promise;
          console.log("PDF loaded successfully from:", pdfPath);
          break;
        } catch (err) {
          console.warn("Failed to load from:", pdfPath, err);
          lastError = err;
        }
      }

      if (!pdf) {
        throw lastError || new Error("Could not load PDF from any path");
      }

      setPdfDoc(pdf);
      setTotalPages(pdf.numPages);
      setCurrentPage(1);
      setLoading(false);
      console.log("PDF loaded successfully. Total pages:", pdf.numPages);
    } catch (error) {
      console.error("Error loading PDF:", error);
      const errorMsg = `Gagal memuat buku "${title}".\n\nPastikan file PDF "${filename}" tersedia di folder:\n/public/assets/materials/story-book/`;
      setError(errorMsg);
      setLoading(false);

      // Redirect back after error
      setTimeout(() => {
        navigate("/story-book");
      }, 5000);
    }
  };

  const renderPage = async (pageNum: number) => {
    if (!pdfDoc) return;
    try {
      const page = await pdfDoc.getPage(pageNum);
      const canvas = document.getElementById("pdf-canvas") as HTMLCanvasElement;
      if (!canvas) return;
      const context = canvas.getContext("2d");
      const viewport = page.getViewport({ scale: zoom * 1.5 });
      canvas.height = viewport.height;
      canvas.width = viewport.width;
      await page.render({ canvasContext: context, viewport }).promise;
    } catch (error) {
      console.error("Error rendering page:", error);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      triggerPageFlipbook();
      setTimeout(() => setCurrentPage((prev) => prev - 1), 600);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      triggerPageFlipbook();
      setTimeout(() => setCurrentPage((prev) => prev + 1), 600);
    }
  };

  const handleZoomIn = () => {
    if (zoom < 2) {
      setZoom(zoom + 0.2);
    }
  };

  const handleZoomOut = () => {
    if (zoom > 0.5) {
      setZoom(zoom - 0.2);
    }
  };

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleClose = () => {
    window.close();
    // Fallback jika window.close() tidak bekerja
    setTimeout(() => {
      navigate("/story-book");
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-gray-800 text-white px-4 py-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-4">
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition"
            title="Tutup"
          >
            <X size={20} />
          </button>
          <h1 className="text-lg font-semibold truncate max-w-md">{title}</h1>
        </div>

        <div className="flex items-center gap-2">
          {/* Zoom Controls */}
          <div className="hidden md:flex items-center gap-2 bg-gray-700 rounded-lg px-2 py-1">
            <button
              onClick={handleZoomOut}
              disabled={zoom <= 0.5}
              className="p-2 hover:bg-gray-600 rounded disabled:opacity-50 disabled:cursor-not-allowed transition"
              title="Zoom Out"
            >
              <ZoomOut size={18} />
            </button>
            <span className="text-sm min-w-[60px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={handleZoomIn}
              disabled={zoom >= 2}
              className="p-2 hover:bg-gray-600 rounded disabled:opacity-50 disabled:cursor-not-allowed transition"
              title="Zoom In"
            >
              <ZoomIn size={18} />
            </button>
          </div>

          {/* Fullscreen */}
          <button
            onClick={toggleFullscreen}
            className="p-2 hover:bg-gray-700 rounded-lg transition"
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          >
            {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
          </button>
        </div>
      </div>

      {/* PDF Viewer One Page Reading with Page Curl Transition */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 overflow-auto">
        <div className="relative w-full max-w-2xl flex flex-col items-center">
          <div className="flex justify-center w-full mb-4">
            <span className="font-semibold text-lg">
              Halaman {currentPage} / {totalPages}
            </span>
          </div>
          <div className="flipbook-canvas-wrapper w-full">
            {/* Full canvas for static right side */}
            <canvas
              ref={canvasRef}
              id="pdf-canvas"
              className="max-w-full h-auto shadow-2xl rounded-xl"
              style={{ display: pdfDoc && !error ? "block" : "none" }}
            />
            {/* Animated left half overlay for flip effect */}
            {isCurling && (
              <div className="flipbook-canvas-half">
                <div
                  className="page-flipbook-half"
                  style={{ width: "100%", height: "100%" }}
                >
                  <div className="page-flipbook-half-overlay" />
                </div>
              </div>
            )}
          </div>
          {/* Loading State */}
          {loading && !error && (
            <div className="flex items-center justify-center p-8">
              <div className="text-white text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto mb-4"></div>
                <p className="text-lg font-medium">Memuat buku...</p>
                <p className="text-sm text-gray-400 mt-2">{filename}</p>
              </div>
            </div>
          )}
          {/* Error State */}
          {error && (
            <div className="flex items-center justify-center p-8 max-w-2xl">
              <div className="bg-red-900/50 border border-red-500 rounded-lg p-6 text-white text-center">
                <div className="text-6xl mb-4">⚠️</div>
                <h3 className="text-xl font-bold mb-3">Gagal Memuat PDF</h3>
                <p className="text-gray-300 whitespace-pre-line mb-4">
                  {error}
                </p>
                <div className="flex gap-3 justify-center">
                  <button
                    onClick={() => window.location.reload()}
                    className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg font-medium transition"
                  >
                    Coba Lagi
                  </button>
                  <button
                    onClick={() => navigate("/story-book")}
                    className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg font-medium transition"
                  >
                    Kembali ke Library
                  </button>
                </div>
                <p className="text-sm text-gray-400 mt-4">
                  Otomatis kembali dalam 5 detik...
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Controls */}
      <div className="bg-gray-800 text-white px-4 py-3 flex items-center justify-between shadow-lg">
        {/* Page Navigation */}
        <div className="flex items-center gap-2">
          <button
            onClick={goToPrevPage}
            disabled={currentPage <= 1}
            className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg disabled:bg-gray-700 disabled:cursor-not-allowed transition font-medium"
          >
            <ChevronLeft size={20} />
            <span className="hidden sm:inline">Previous</span>
          </button>

          <div className="px-4 py-2 bg-gray-700 rounded-lg">
            <span className="font-medium">
              {currentPage} / {totalPages}
            </span>
          </div>

          <button
            onClick={goToNextPage}
            disabled={currentPage >= totalPages}
            className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg disabled:bg-gray-700 disabled:cursor-not-allowed transition font-medium"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Mobile Zoom Controls */}
        <div className="flex md:hidden items-center gap-2 bg-gray-700 rounded-lg px-2 py-1">
          <button
            onClick={handleZoomOut}
            disabled={zoom <= 0.5}
            className="p-2 hover:bg-gray-600 rounded disabled:opacity-50"
          >
            <ZoomOut size={16} />
          </button>
          <span className="text-xs min-w-[50px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={handleZoomIn}
            disabled={zoom >= 2}
            className="p-2 hover:bg-gray-600 rounded disabled:opacity-50"
          >
            <ZoomIn size={16} />
          </button>
        </div>

        {/* Page Input - Desktop only */}
        <div className="hidden lg:flex items-center gap-2">
          <label className="text-sm text-gray-400">Go to page:</label>
          <input
            type="number"
            min={1}
            max={totalPages}
            value={currentPage}
            onChange={(e) => {
              const page = parseInt(e.target.value);
              if (page >= 1 && page <= totalPages) {
                setCurrentPage(page);
              }
            }}
            className="w-20 px-3 py-1 bg-gray-700 border border-gray-600 rounded-lg text-center focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>
    </div>
  );
}
