import { useState, useEffect } from "react";
import GameLayout from "../GameLayout";
import CompletionModal from "../CompletionModal";
import useGameProgress from "../useGameProgress";

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

export default function Level17Cerita() {
  const { completeGame } = useGameProgress(17, "cerita");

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
    title: "Imah Sundaan",
    content: [
      "Imah Sunda téh asalna tina kai. Hateupna dijieun tina injuk atawa daun rumbia.",
      "Imah Sunda miboga golodog atawa tangga pikeun naék ka jero imah. Lantaina dipupus luhur tina taneuh.",
      "Di hareupeun imah biasana aya patengahan. Éta témpat ngayakeun upacara atawa kumpul bareng.",
      "Imah Sunda dicirian ku wangunan anu alus tur harmonis jeung alam. Hawa di jero imah tiis pisan.",
      "Kiwari, imah Sunda mimiti jarang. Loba urang geus ngagunakeun beton jeung témbok.",
    ],
    translation: [
      "Rumah Sunda itu asalnya dari kayu. Atapnya dibuat dari ijuk atau daun rumbia.",
      "Rumah Sunda punya tangga untuk naik ke dalam rumah. Lantainya ditinggikan dari tanah.",
      "Di depan rumah biasanya ada halaman tengah. Itu tempat mengadakan upacara atau kumpul bersama.",
      "Rumah Sunda ditandai dengan bangunan yang indah dan harmonis dengan alam. Udara di dalam rumah sangat dingin.",
      "Sekarang, rumah Sunda mulai jarang. Banyak orang sudah menggunakan beton dan tembok.",
    ],
  };

  const questions: Question[] = [
    {
      question: "Imah Sunda dijieun tina naon?",
      options: ["Beton", "Kai", "Témbok", "Batu"],
      correctAnswer: 1,
    },
    {
      question: "Naon anu dipaké pikeun ngahateup imah Sunda?",
      options: ["Séng", "Genteng", "Injuk atawa rumbia", "Asbes"],
      correctAnswer: 2,
    },
    {
      question: "Naon sebutan tempat di hareupeun imah pikeun upacara?",
      options: ["Golodog", "Patengahan", "Lantai", "Hateup"],
      correctAnswer: 1,
    },
    {
      question: "Kumaha hawa di jero imah Sunda?",
      options: ["Panas", "Tiis", "Lembab", "Bau"],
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
      setFeedback("✓ Bener pisan! Pinter!");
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
      setFeedback("✗ Coba deui! Baca baik-baik!");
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
        title="Imah Sundaan"
        level={17}
        score={score}
        timeElapsed={timeElapsed}
      >
        <div className="max-w-4xl mx-auto">
          {showStory ? (
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-xl p-8 mb-8">
              <div className="text-center mb-6">
                <span className="text-4xl mb-4 block">🏡</span>
                <h2 className="text-3xl font-bold text-green-800 mb-2">
                  {story.title}
                </h2>
                <p className="text-sm text-green-600">
                  Carita ngeunaan arsitektur tradisional Sunda
                </p>
              </div>

              <div className="space-y-6 mb-8">
                {story.content.map((paragraph, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-6 shadow-md"
                  >
                    <p className="text-xl text-gray-800 mb-3 leading-relaxed">
                      {paragraph}
                    </p>
                    <p className="text-sm text-gray-500 italic border-l-4 border-green-300 pl-4">
                      {story.translation[index]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <button
                  onClick={() => setShowStory(false)}
                  className="px-12 py-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold text-lg rounded-xl shadow-lg transform hover:scale-105 transition"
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
                    className="text-sm text-green-600 hover:text-green-700 font-semibold"
                  >
                    📖 Baca Deui Carita
                  </button>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all duration-500"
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
                            : "bg-green-100 border-2 border-green-500 text-green-800"
                          : "bg-gray-50 border-2 border-gray-200 text-gray-700 hover:bg-green-50 hover:border-green-300"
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
                  className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold rounded-lg transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ✓ Cek Jawaban
                </button>
              </div>

              {feedback && (
                <div
                  className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 px-8 py-4 rounded-xl shadow-lg text-xl font-bold animate-fade-in ${
                    feedback.includes("Bener")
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
        level={17}
        onRetry={handleRetry}
      />
    </>
  );
}
