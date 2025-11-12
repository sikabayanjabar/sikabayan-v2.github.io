import { useState, useEffect } from "react";
import { BookOpen, Lock, Play, FileEdit, X, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Sidebar from "@/components/Sidebar";

interface Module {
  id: number;
  bab: number;
  title: string;
  description: string;
  thumbnail: string;
  isLocked: boolean;
  progress: number;
  type: "video" | "document" | "pdf" | "image";
  videoUrl?: string;
  pdfUrl?: string;
  latihanScore?: number; // Score latihan (0-100)
}

export default function LearningPage() {
  const navigate = useNavigate();
  const [selectedBab, setSelectedBab] = useState<string>("");
  const [modules, setModules] = useState<Module[]>([]);
  const [filteredModules, setFilteredModules] = useState<Module[]>([]);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);

  // Sample data - replace with API call
  useEffect(() => {
    const modulesData: Module[] = [
      {
        id: 1,
        bab: 1,
        title: "Sejarah Aksara Sunda",
        description: "Mengenal sejarah dan asal-usul aksara Sunda",
        thumbnail: "/assets/images/modules/sejarah.jpg",
        isLocked: false,
        progress: 100,
        type: "video",
        videoUrl:
          "https://www.youtube.com/embed/Uhqy8vvIUbA?si=d2BAYRUIivVZjVYh",
        pdfUrl: "/assets/materials/e-module/emodule-bab1.pdf",
        latihanScore: 95,
      },
      {
        id: 2,
        bab: 2,
        title: "Pengenalan Aksara Dasar",
        description: "Belajar 7 aksara dasar Sunda",
        thumbnail: "/assets/images/modules/aksara-dasar.jpg",
        isLocked: false,
        progress: 75,
        type: "document",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        pdfUrl: "/assets/materials/e-module/emodule-bab2.pdf",
        latihanScore: 80,
      },
      {
        id: 4,
        bab: 3,
        title: "Pengenalan Kata",
        description: "Belajar membentuk kata dari aksara Sunda",
        thumbnail: "/assets/images/modules/kata.jpg",
        isLocked: false,
        progress: 25,
        type: "video",
        videoUrl:
          "https://www.youtube.com/embed/Uhqy8vvIUbA?si=d2BAYRUIivVZjVYh",
        pdfUrl: "/assets/materials/e-module/emodule-bab3.pdf",
        latihanScore: undefined,
      },
      {
        id: 6,
        bab: 4,
        title: "Angka dalam Aksara Sunda",
        description: "Mengenal angka 1-10 dalam aksara Sunda",
        thumbnail: "/assets/images/modules/angka.jpg",
        isLocked: true,
        progress: 0,
        type: "pdf",
        videoUrl:
          "https://www.youtube.com/embed/Uhqy8vvIUbA?si=d2BAYRUIivVZjVYh",
        pdfUrl: "/assets/materials/e-module/emodule-bab4.pdf",
        latihanScore: undefined,
      },
      {
        id: 7,
        bab: 5,
        title: "Latihan Membaca Sederhana",
        description: "Membaca kalimat sederhana dalam aksara Sunda",
        thumbnail: "/assets/images/modules/membaca.jpg",
        isLocked: true,
        progress: 0,
        type: "video",
        videoUrl:
          "https://www.youtube.com/embed/Uhqy8vvIUbA?si=d2BAYRUIivVZjVYh",
        pdfUrl: "/assets/materials/e-module/emodule-bab5.pdf",
        latihanScore: undefined,
      },
      {
        id: 8,
        bab: 6,
        title: "Kartu Kata Aksara Sunda",
        description: "Kumpulan kartu kata untuk belajar",
        thumbnail: "/assets/images/modules/kartu-kata.jpg",
        isLocked: true,
        progress: 0,
        type: "image",
        videoUrl:
          "https://www.youtube.com/embed/Uhqy8vvIUbA?si=d2BAYRUIivVZjVYh",
        pdfUrl: "/assets/materials/e-module/emodule-bab6.pdf",
        latihanScore: undefined,
      },
    ];
    setModules(modulesData);
    setFilteredModules(modulesData);
  }, []);

  // Filter modules based on selected BAB
  useEffect(() => {
    if (selectedBab === "") {
      setFilteredModules(modules);
    } else {
      setFilteredModules(
        modules.filter((module) => module.bab === parseInt(selectedBab))
      );
    }
  }, [selectedBab, modules]);

  const handleModuleClick = (module: Module) => {
    if (module.isLocked) {
      alert(
        "Module ini masih terkunci. Selesaikan module sebelumnya untuk membuka!"
      );
      return;
    }
    // Open video modal
    setSelectedModule(module);
    setShowVideoModal(true);
  };

  const handleReadPdf = (module: Module) => {
    if (module.isLocked) {
      alert(
        "Module ini masih terkunci. Selesaikan module sebelumnya untuk membuka!"
      );
      return;
    }
    // Open PDF modal
    setSelectedModule(module);
    setShowPdfModal(true);
  };

  const handleLatihan = (module: Module) => {
    if (module.isLocked) {
      alert(
        "Module ini masih terkunci. Selesaikan module sebelumnya untuk membuka!"
      );
      return;
    }
    // Redirect Bab 2 to Latihan2Page, others to default latihan page
    if (module.bab === 2) {
      navigate("/learning/latihan2", { state: { module } });
    } else {
      navigate(`/learning/latihan/${module.id}`, { state: { module } });
    }
  };

  const closeVideoModal = () => {
    setShowVideoModal(false);
    setSelectedModule(null);
  };

  const closePdfModal = () => {
    setShowPdfModal(false);
    setSelectedModule(null);
  };

  const getScoreColor = (score: number | undefined) => {
    if (!score) return "text-gray-400";
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBgColor = (score: number | undefined) => {
    if (!score) return "bg-gray-100";
    if (score >= 80) return "bg-green-50";
    if (score >= 60) return "bg-yellow-50";
    return "bg-red-50";
  };

  return (
    <>
      <Sidebar />
      <div className="flex-1 ml-0 md:ml-64 transition-all duration-300">
        <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-50 py-8 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Header Card */}
            <div className="flex justify-center mb-8">
              <div className="bg-gradient-to-r from-cyan-500 to-teal-500 rounded-3xl shadow-2xl px-8 py-6 max-w-5xl w-full">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white text-center leading-tight">
                  MARI MENGENAL AKSARA SUNDA MELALUI E-MODULE
                </h1>
              </div>
            </div>

            {/* Filter Section */}
            <div className="flex justify-center mb-8">
              <select
                value={selectedBab}
                onChange={(e) => setSelectedBab(e.target.value)}
                className="px-6 py-3 rounded-full border-2 border-cyan-500 bg-white text-gray-800 font-medium text-base cursor-pointer min-w-[250px] focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2724%27%20height=%2724%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27%232093a4%27%20stroke-width=%272%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27%3e%3cpolyline%20points=%276%209%2012%2015%2018%209%27%3e%3c/polyline%3e%3c/svg%3e')] bg-no-repeat bg-[right_1rem_center] bg-[length:20px] pr-12"
              >
                <option value="">Pilih BAB</option>
                <option value="1">BAB 1 - Sejarah</option>
                <option value="2">BAB 2 - Pengenalan Aksara</option>
                <option value="3">BAB 3 - Pengenalan Kata</option>
                <option value="4">BAB 4 - Pengenalan Angka</option>
                <option value="5">BAB 5 - Latihan Membaca</option>
                <option value="6">BAB 6 - Kartu Kata</option>
              </select>
            </div>

            {/* Modules Grid */}
            <div className="flex justify-center">
              <div className="flex flex-wrap justify-center gap-8 p-4 max-w-6xl">
                {filteredModules.map((module) => (
                  <div
                    key={module.id}
                    className={`w-[300px] bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 flex flex-col ${
                      module.isLocked
                        ? "opacity-60"
                        : "hover:-translate-y-2 hover:shadow-2xl"
                    }`}
                  >
                    {/* Thumbnail */}
                    <div className="relative h-48 bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center overflow-hidden">
                      {module.isLocked && (
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-10">
                          <Lock className="w-16 h-16 text-white" />
                        </div>
                      )}
                      <BookOpen className="w-20 h-20 text-white/80" />
                      {/* Progress Bar */}
                      {module.progress > 0 && !module.isLocked && (
                        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/30">
                          <div
                            className="h-full bg-white transition-all duration-300"
                            style={{ width: `${module.progress}%` }}
                          />
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5 flex-1 flex flex-col">
                      {/* Badge */}
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-xs font-semibold">
                          BAB {module.bab}
                        </span>
                        <div
                          className={`flex items-center gap-1 px-3 py-1 rounded-full ${getScoreBgColor(
                            module.latihanScore
                          )}`}
                        >
                          <Award
                            className={`w-4 h-4 ${getScoreColor(
                              module.latihanScore
                            )}`}
                          />
                          <span
                            className={`text-xs font-semibold ${getScoreColor(
                              module.latihanScore
                            )}`}
                          >
                            {module.latihanScore
                              ? `${module.latihanScore}`
                              : "-"}
                          </span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
                        {module.title}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {module.description}
                      </p>

                      {/* Progress Info */}
                      {module.progress > 0 && !module.isLocked && (
                        <div className="mb-4">
                          <div className="flex justify-between items-center text-xs text-gray-500 mb-1">
                            <span>Progress</span>
                            <span className="font-semibold">
                              {module.progress}%
                            </span>
                          </div>
                          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-cyan-500 to-teal-500 transition-all duration-300"
                              style={{ width: `${module.progress}%` }}
                            />
                          </div>
                        </div>
                      )}

                      {/* Spacer to push buttons to bottom */}
                      <div className="flex-1"></div>

                      {/* Buttons */}
                      <div className="space-y-2">
                        {/* Button Video */}
                        <button
                          disabled={module.isLocked}
                          onClick={() => handleModuleClick(module)}
                          className={`w-full py-3 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center gap-2 ${
                            module.isLocked
                              ? "bg-gray-400 cursor-not-allowed"
                              : module.progress === 100
                              ? "bg-gradient-to-r from-green-500 to-emerald-500 hover:shadow-lg hover:scale-105"
                              : module.progress > 0
                              ? "bg-gradient-to-r from-orange-500 to-amber-500 hover:shadow-lg hover:scale-105"
                              : "bg-gradient-to-r from-cyan-500 to-teal-500 hover:shadow-lg hover:scale-105"
                          }`}
                        >
                          {module.isLocked ? (
                            <>
                              <Lock className="w-5 h-5" />
                              Terkunci
                            </>
                          ) : (
                            <>
                              <Play className="w-5 h-5" />
                              Tonton Video
                            </>
                          )}
                        </button>

                        {/* Button Baca E-Module (PDF) */}
                        <button
                          disabled={module.isLocked}
                          onClick={() => handleReadPdf(module)}
                          className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                            module.isLocked
                              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                              : "bg-white text-cyan-600 border-2 border-cyan-500 hover:bg-cyan-50 hover:shadow-lg hover:scale-105"
                          }`}
                        >
                          {module.isLocked ? (
                            <>
                              <Lock className="w-5 h-5" />
                              Terkunci
                            </>
                          ) : (
                            <>
                              <BookOpen className="w-5 h-5" />
                              Baca E-Module
                            </>
                          )}
                        </button>

                        {/* Button Latihan */}
                        <button
                          disabled={module.isLocked}
                          onClick={() => handleLatihan(module)}
                          className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                            module.isLocked
                              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                              : "bg-white text-orange-600 border-2 border-orange-500 hover:bg-orange-50 hover:shadow-lg hover:scale-105"
                          }`}
                        >
                          {module.isLocked ? (
                            <>
                              <Lock className="w-5 h-5" />
                              Terkunci
                            </>
                          ) : (
                            <>
                              <FileEdit className="w-5 h-5" />
                              Latihan
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Empty State */}
            {filteredModules.length === 0 && (
              <div className="text-center py-16">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-400 mb-2">
                  Tidak ada module untuk BAB ini
                </h3>
                <p className="text-gray-500">
                  Pilih BAB lain atau reset filter
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showVideoModal && selectedModule && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-cyan-500 to-teal-500 p-6 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  {selectedModule.title}
                </h2>
                <p className="text-white/80 text-sm">
                  BAB {selectedModule.bab} - Video Pembelajaran
                </p>
              </div>
              <button
                onClick={closeVideoModal}
                className="p-2 hover:bg-white/20 rounded-full transition"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>

            {/* Video Container */}
            <div
              className="relative w-full"
              style={{ paddingBottom: "56.25%" }}
            >
              <iframe
                src={selectedModule.videoUrl}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={selectedModule.title}
              ></iframe>
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-gray-50">
              <p className="text-gray-600 mb-4">{selectedModule.description}</p>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    closeVideoModal();
                    handleReadPdf(selectedModule);
                  }}
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-xl font-semibold hover:shadow-lg transition flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-5 h-5" />
                  Baca E-Module
                </button>
                <button
                  onClick={() => {
                    closeVideoModal();
                    handleLatihan(selectedModule);
                  }}
                  className="flex-1 py-3 px-4 bg-white text-orange-600 border-2 border-orange-500 rounded-xl font-semibold hover:bg-orange-50 transition flex items-center justify-center gap-2"
                >
                  <FileEdit className="w-5 h-5" />
                  Mulai Latihan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PDF Modal */}
      {showPdfModal && selectedModule && (
        <div className="fixed inset-0 bg-black/90 z-50 flex flex-col">
          {/* PDF Header */}
          <div className="bg-gradient-to-r from-cyan-500 to-teal-500 p-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <BookOpen className="w-6 h-6 text-white" />
              <div>
                <h2 className="text-xl font-bold text-white">
                  {selectedModule.title}
                </h2>
                <p className="text-white/80 text-sm">
                  BAB {selectedModule.bab} - E-Module
                </p>
              </div>
            </div>
            <button
              onClick={closePdfModal}
              className="p-2 hover:bg-white/20 rounded-full transition"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* PDF Viewer - controls hidden */}
          <div className="flex-1 overflow-hidden">
            <iframe
              src={`${selectedModule.pdfUrl}#toolbar=0`}
              className="w-full h-full"
              title={selectedModule.title}
              style={{ border: "none" }}
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
}
