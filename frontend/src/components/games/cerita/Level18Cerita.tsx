import { useState, useEffect } from "react";
import GameLayout from "../GameLayout";
import CompletionModal from "../CompletionModal";
import useGameProgress from "../useGameProgress";

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

export default function Level18Cerita() {
  const { completeGame } = useGameProgress(18, "cerita");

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
    title: "Sangkuriang jeung Tangkuban Parahu",
    content: [
      "Jaman baheula, aya hiji mojang geulis ngaranna Dayang Sumbi. Mantenna boga anak lalaki ngaranna Sangkuriang.",
      "Hiji poé, Dayang Sumbi ngahakan Sangkuriang pikeun moro kancil di leuweung. Tapi Sangkuriang teu meunang kancil.",
      "Sangkuriang sieun ka indungna. Mantenna moro Si Tumang, anjing miara kulawarga. Si Tumang dibawa mulang.",
      "Nalika Dayang Sumbi terang yén éta Si Tumang, mantenna ambek pisan. Dayang Sumbi neunggeul Sangkuriang ku haleuk.",
      "Sangkuriang kabur ti imah. Mangsa liwat, Sangkuriang balik ka kampung tapi teu inget ka indungna.",
      "Dayang Sumbi tetep ngora alatan dikaruniaan ku déwa. Sangkuriang jeung Dayang Sumbi silih bogoh.",
      "Nalika Dayang Sumbi nempo tapak tatu di sirah Sangkuriang, mantenna inget. Éta anakna sorangan!",
      "Pikeun nyegah kawinan, Dayang Sumbi mere syarat: Sangkuriang kudu nyieun situ jeung parahu dina sapeuting.",
      "Sangkuriang digawé beurat. Nalika ampir réngsé, Dayang Sumbi nyieun hayam gorong. Sangkuriang ngira geus subuh.",
      "Ambek jeung kuciwa, Sangkuriang najong parahu nu ampir réngsé. Parahu éta jadi Gunung Tangkuban Parahu.",
    ],
    translation: [
      "Zaman dahulu, ada seorang gadis cantik bernama Dayang Sumbi. Dia punya anak laki-laki bernama Sangkuriang.",
      "Suatu hari, Dayang Sumbi menyuruh Sangkuriang untuk berburu kancil di hutan. Tapi Sangkuriang tidak dapat kancil.",
      "Sangkuriang takut pada ibunya. Dia berburu Si Tumang, anjing peliharaan keluarga. Si Tumang dibawa pulang.",
      "Ketika Dayang Sumbi tahu bahwa itu Si Tumang, dia marah sekali. Dayang Sumbi memukul Sangkuriang dengan haleuk (alat tenun).",
      "Sangkuriang kabur dari rumah. Waktu berlalu, Sangkuriang kembali ke kampung tapi tidak ingat pada ibunya.",
      "Dayang Sumbi tetap muda karena dikaruniai oleh dewa. Sangkuriang dan Dayang Sumbi saling cinta.",
      "Ketika Dayang Sumbi melihat bekas luka di kepala Sangkuriang, dia ingat. Itu anaknya sendiri!",
      "Untuk mencegah pernikahan, Dayang Sumbi memberi syarat: Sangkuriang harus membuat danau dan perahu dalam semalam.",
      "Sangkuriang bekerja keras. Ketika hampir selesai, Dayang Sumbi membuat ayam berkokok. Sangkuriang mengira sudah subuh.",
      "Marah dan kecewa, Sangkuriang menendang perahu yang hampir selesai. Perahu itu jadi Gunung Tangkuban Parahu.",
    ],
  };

  const questions: Question[] = [
    {
      question: "Saha ngaranna indung Sangkuriang?",
      options: ["Si Tumang", "Dayang Sumbi", "Dewi Sri", "Nyai Roro Kidul"],
      correctAnswer: 1,
    },
    {
      question: "Naon anu diparéntahkeun Dayang Sumbi ka Sangkuriang?",
      options: ["Moro kancil", "Nyieun imah", "Meuli baju", "Nyieun parahu"],
      correctAnswer: 0,
    },
    {
      question: "Saha Si Tumang?",
      options: [
        "Bapa Sangkuriang",
        "Anjing miara kulawarga",
        "Babaturan Sangkuriang",
        "Déwa",
      ],
      correctAnswer: 1,
    },
    {
      question: "Naha Dayang Sumbi neunggeul Sangkuriang?",
      options: [
        "Sangkuriang males",
        "Sangkuriang moro Si Tumang",
        "Sangkuriang teu daék dahar",
        "Sangkuriang teu hormat",
      ],
      correctAnswer: 1,
    },
    {
      question: "Naon syarat anu dibikeun ku Dayang Sumbi ka Sangkuriang?",
      options: [
        "Moro kancil",
        "Nyieun imah",
        "Nyieun situ jeung parahu dina sapeuting",
        "Mulang ka leuweung",
      ],
      correctAnswer: 2,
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
      setFeedback("✓ Alus teuing! Pinter pisan!");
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
      setFeedback("✗ Salah! Baca deui legendana!");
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
        title="Legenda Tangkuban Parahu"
        level={18}
        score={score}
        timeElapsed={timeElapsed}
      >
        <div className="max-w-4xl mx-auto">
          {showStory ? (
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-xl p-8 mb-8">
              <div className="text-center mb-6">
                <span className="text-4xl mb-4 block">🏔️</span>
                <h2 className="text-3xl font-bold text-blue-800 mb-2">
                  {story.title}
                </h2>
                <p className="text-sm text-blue-600">
                  Legenda ti tanah Pasundan
                </p>
              </div>

              <div className="space-y-4 mb-8 max-h-[500px] overflow-y-auto pr-2">
                {story.content.map((paragraph, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-6 shadow-md"
                  >
                    <p className="text-lg text-gray-800 mb-3 leading-relaxed">
                      {paragraph}
                    </p>
                    <p className="text-sm text-gray-500 italic border-l-4 border-blue-300 pl-4">
                      {story.translation[index]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <button
                  onClick={() => setShowStory(false)}
                  className="px-12 py-4 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-bold text-lg rounded-xl shadow-lg transform hover:scale-105 transition"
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
                    className="text-sm text-blue-600 hover:text-blue-700 font-semibold"
                  >
                    📖 Baca Deui Legenda
                  </button>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-indigo-500 h-3 rounded-full transition-all duration-500"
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
                            : "bg-blue-100 border-2 border-blue-500 text-blue-800"
                          : "bg-gray-50 border-2 border-gray-200 text-gray-700 hover:bg-blue-50 hover:border-blue-300"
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
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-semibold rounded-lg transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ✓ Cek Jawaban
                </button>
              </div>

              {feedback && (
                <div
                  className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 px-8 py-4 rounded-xl shadow-lg text-xl font-bold animate-fade-in ${
                    feedback.includes("Alus")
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
        level={18}
        onRetry={handleRetry}
      />
    </>
  );
}
