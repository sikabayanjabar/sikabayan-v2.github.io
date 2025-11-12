import { useState, useEffect } from "react";
import GameLayout from "../GameLayout";
import CompletionModal from "../CompletionModal";
import useGameProgress from "../useGameProgress";

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

export default function Level19Cerita() {
  const { completeGame } = useGameProgress(19, "cerita");

  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [showCompletion, setShowCompletion] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showStory, setShowStory] = useState(true);

  const story = {
    title: "Dialog: Tatangga Anyar",
    content: [
      "**Budi:** Wilujeng enjing, Bi! Abdi tatangga anyar di gigireun.",
      "**Bibi Enok:** Oh, wilujeng sumping! Nami abdi Bibi Enok. Kumaha nami anjeun?",
      "**Budi:** Nami abdi Budi. Abdi karek ngalih ti Bandung.",
      "**Bibi Enok:** Alus pisan! Upami peryogi bantuan, entong sungkan. Anjeun cicing sareng saha?",
      "**Budi:** Abdi cicing sareng kulawarga abdi: pamajikan jeung dua budak.",
      "**Bibi Enok:** Budak anjeun umurna sabaraha?",
      "**Budi:** Si Sulung umurna dalapan taun, si bungsu umurna lima taun. Maranéhna keur sakola di SD gigireun.",
      "**Bibi Enok:** Sami sareng incuna abdi! Engké bisa babarengan ulin.",
      "**Budi:** Nya, éta mah saé pisan! Hatur nuhun, Bi Enok.",
      "**Bibi Enok:** Sami-sami. Mangga mun aya waktu, ngariung babarengan!",
    ],
    translation: [
      "**Budi:** Selamat pagi, Bi! Saya tetangga baru di sebelah.",
      "**Bibi Enok:** Oh, selamat datang! Nama saya Bibi Enok. Bagaimana nama Anda?",
      "**Budi:** Nama saya Budi. Saya baru pindah dari Bandung.",
      "**Bibi Enok:** Bagus sekali! Kalau perlu bantuan, jangan sungkan. Anda tinggal dengan siapa?",
      "**Budi:** Saya tinggal dengan keluarga saya: istri dan dua anak.",
      "**Bibi Enok:** Anak Anda umurnya berapa?",
      "**Budi:** Si sulung umurnya delapan tahun, si bungsu umurnya lima tahun. Mereka sedang sekolah di SD sebelah.",
      "**Bibi Enok:** Sama dengan cucu saya! Nanti bisa bermain bersama.",
      "**Budi:** Ya, itu sangat bagus! Terima kasih, Bi Enok.",
      "**Bibi Enok:** Sama-sama. Silakan kalau ada waktu, berkumpul bersama!",
    ],
  };

  const questions: Question[] = [
    {
      question: "Saha anu tatangga anyar?",
      options: ["Bibi Enok", "Budi", "Si Sulung", "Incu Bibi Enok"],
      correctAnswer: 1,
    },
    {
      question: "Ti mana asalna Budi?",
      options: ["Jakarta", "Bandung", "Bogor", "Sukabumi"],
      correctAnswer: 1,
    },
    {
      question: "Sabaraha anak anu dipiboga ku Budi?",
      options: ["Hiji", "Dua", "Tilu", "Opat"],
      correctAnswer: 1,
    },
    {
      question: "Umur anak bungsu Budi sabaraha?",
      options: ["Dalapan taun", "Genep taun", "Lima taun", "Tujuh taun"],
      correctAnswer: 2,
    },
    {
      question: "Naon anu ditawarkeun ku Bibi Enok ka Budi?",
      options: [
        "Dahar babarengan",
        "Bantuan lamun peryogi",
        "Nginjeum duit",
        "Ngarojong sakola",
      ],
      correctAnswer: 1,
    },
  ];

  const maxScore = questions.length * 100;
  const currentQ = questions[currentQuestion];

  useEffect(() => {
    const timer = setInterval(() => setTimeElapsed((prev) => prev + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAnswerSelect = (index: number) => {
    if (feedback) return;
    setSelectedAnswer(index);
  };

  const handleCheck = () => {
    if (selectedAnswer === null) return;

    if (selectedAnswer === currentQ.correctAnswer) {
      setScore((prev) => prev + 100);
      setCorrectAnswers((prev) => prev + 1);
      setFeedback("✓ Leres pisan! Hebat!");
      new Audio("/assets/audio/correct.mp3").play().catch(() => {});

      setTimeout(() => {
        setFeedback(null);
        setSelectedAnswer(null);
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion((prev) => prev + 1);
        } else {
          handleComplete();
        }
      }, 2000);
    } else {
      setWrongAnswers((prev) => prev + 1);
      setFeedback("✗ Kirang pas! Baca dialogna deui!");
      new Audio("/assets/audio/wrong.mp3").play().catch(() => {});
      setTimeout(() => setFeedback(null), 2500);
    }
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
    setSelectedAnswer(null);
    setFeedback(null);
    setShowStory(true);
  };

  const progress = Math.round((currentQuestion / questions.length) * 100);

  return (
    <>
      <GameLayout
        title="Paguneman Sundaan"
        level={19}
        score={score}
        timeElapsed={timeElapsed}
      >
        <div className="max-w-4xl mx-auto">
          {showStory ? (
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-xl p-8 mb-8">
              <div className="text-center mb-6">
                <span className="text-4xl mb-4 block">💬</span>
                <h2 className="text-3xl font-bold text-purple-800 mb-2">
                  {story.title}
                </h2>
                <p className="text-sm text-purple-600">
                  Dialog sapopoé dina basa Sunda
                </p>
              </div>

              <div className="space-y-3 mb-8 max-h-[500px] overflow-y-auto pr-2">
                {story.content.map((line, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-5 shadow-md"
                  >
                    <p
                      className="text-lg text-gray-800 mb-2 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: line }}
                    />
                    <p
                      className="text-sm text-gray-500 italic border-l-4 border-purple-300 pl-4"
                      dangerouslySetInnerHTML={{
                        __html: story.translation[index],
                      }}
                    />
                  </div>
                ))}
              </div>

              <div className="text-center">
                <button
                  onClick={() => setShowStory(false)}
                  className="px-12 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold text-lg rounded-xl shadow-lg transform hover:scale-105 transition"
                >
                  Mimiti Soal 🎯
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">
                    Soal {currentQuestion + 1} dari {questions.length}
                  </span>
                  <button
                    onClick={() => setShowStory(true)}
                    className="text-sm text-purple-600 hover:text-purple-700 font-semibold"
                  >
                    💬 Baca Deui Dialog
                  </button>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
                  {currentQ.question}
                </h3>

                <div className="space-y-4">
                  {currentQ.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={feedback !== null}
                      className={`w-full p-6 rounded-xl text-left text-lg font-semibold transition-all transform hover:scale-102 ${
                        selectedAnswer === index
                          ? feedback
                            ? index === currentQ.correctAnswer
                              ? "bg-green-100 border-2 border-green-500 text-green-800"
                              : "bg-red-100 border-2 border-red-500 text-red-800"
                            : "bg-purple-100 border-2 border-purple-500 text-purple-800"
                          : "bg-gray-50 border-2 border-gray-200 text-gray-700 hover:bg-purple-50 hover:border-purple-300"
                      } ${feedback ? "cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      <span className="inline-block w-8 h-8 bg-white rounded-full text-center leading-8 mr-4 text-sm">
                        {String.fromCharCode(65 + index)}
                      </span>
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => setSelectedAnswer(null)}
                  disabled={selectedAnswer === null || feedback !== null}
                  className="px-8 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  🔄 Reset
                </button>
                <button
                  onClick={handleCheck}
                  disabled={selectedAnswer === null || feedback !== null}
                  className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-lg transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ✓ Cek Jawaban
                </button>
              </div>

              {feedback && (
                <div
                  className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 px-8 py-4 rounded-xl shadow-lg text-xl font-bold animate-fade-in ${
                    feedback.includes("Leres")
                      ? "bg-green-500 text-white"
                      : "bg-red-500 text-white"
                  }`}
                >
                  {feedback}
                </div>
              )}
            </>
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
        level={19}
        onRetry={handleRetry}
      />
    </>
  );
}
