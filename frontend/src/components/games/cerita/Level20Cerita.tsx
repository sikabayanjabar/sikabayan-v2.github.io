import { useState, useEffect } from "react";
import GameLayout from "../GameLayout";
import CompletionModal from "../CompletionModal";
import useGameProgress from "../useGameProgress";

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

export default function Level20Cerita() {
  const { completeGame } = useGameProgress(20, "cerita");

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
    title: "Budaya Sunda: Rupa-Rupa Kasenian",
    content: [
      "Tanah Sunda kacida beunghar ku budaya jeung kasenian. Salah sahiji kasenian anu kawentar nyaéta **wayang golek**.",
      "Wayang golek téh wayang bonéka anu dijieun tina kai. Dalang maénkeun wayang bari nyaritakeun carita, biasana ngeunaan Ramayana atawa Mahabharata.",
      "Salian wayang golek, aya ogé **angklung**. Angklung téh alat musik tradisional Sunda nu dijieun tina awi. Unggal angklung ngahasilkeun sora anu béda.",
      "Angklung geus diakuan ku UNESCO jadi Warisan Budaya Takbenda. Kiwari, angklung dipaké di sakuliah dunya.",
      "Kasenian séjénna nyaéta **jaipongan**, tari tradisional Sunda anu énergétik. Jaipongan ngagabungkeun tari klasik jeung modérn.",
      "Aya ogé **kecapi suling**, musik tradisional Sunda anu lemah lembut. Kecapi téh alat musik kawas gitar, sedengkeun suling dijieun tina awi.",
      "**Pantun Sunda** mangrupa wangun sastra lisan. Pantun biasana diwangun ku opat jajar kalayan pola sajakna a-b-a-b.",
      "Dina upacara adat, urang Sunda mindeng ngayakeun **sérén taun**, upacara syukuran sanggeus panén. Ieu nunjukkeun rasa sukur ka nu Maha Kawasa.",
      "Kuliner Sunda ogé beunghar. Contona **nasi timbel**, **pepes ikan**, jeung **lotek**. Kadaharan Sunda condong amis jeung teu loba lombok.",
      "Ngajaga budaya Sunda téh tanggung jawab urang sadaya. Ku cara diajar jeung ngalaksanakeun, budaya Sunda bakal tetep hirup.",
    ],
    translation: [
      "Tanah Sunda sangat kaya dengan budaya dan kesenian. Salah satu kesenian yang terkenal adalah **wayang golek**.",
      "Wayang golek itu wayang boneka yang dibuat dari kayu. Dalang memainkan wayang sambil bercerita, biasanya tentang Ramayana atau Mahabharata.",
      "Selain wayang golek, ada juga **angklung**. Angklung adalah alat musik tradisional Sunda yang dibuat dari bambu. Setiap angklung menghasilkan suara yang berbeda.",
      "Angklung sudah diakui oleh UNESCO sebagai Warisan Budaya Takbenda. Sekarang, angklung digunakan di seluruh dunia.",
      "Kesenian lainnya adalah **jaipongan**, tari tradisional Sunda yang energetik. Jaipongan menggabungkan tari klasik dan modern.",
      "Ada juga **kecapi suling**, musik tradisional Sunda yang lembut. Kecapi itu alat musik seperti gitar, sedangkan suling dibuat dari bambu.",
      "**Pantun Sunda** merupakan bentuk sastra lisan. Pantun biasanya terdiri dari empat baris dengan pola sajak a-b-a-b.",
      "Dalam upacara adat, orang Sunda sering mengadakan **seren taun**, upacara syukuran setelah panen. Ini menunjukkan rasa syukur kepada Yang Maha Kuasa.",
      "Kuliner Sunda juga kaya. Contohnya **nasi timbel**, **pepes ikan**, dan **lotek**. Makanan Sunda cenderung manis dan tidak banyak cabai.",
      "Menjaga budaya Sunda adalah tanggung jawab kita semua. Dengan cara belajar dan melaksanakan, budaya Sunda akan tetap hidup.",
    ],
  };

  const questions: Question[] = [
    {
      question: "Naon anu dimaksud ku wayang golek?",
      options: [
        "Wayang kulit",
        "Wayang bonéka tina kai",
        "Alat musik",
        "Tari tradisional",
      ],
      correctAnswer: 1,
    },
    {
      question: "Tina naon angklung dijieun?",
      options: ["Kai", "Awi", "Beusi", "Plastik"],
      correctAnswer: 1,
    },
    {
      question: "Saha anu geus ngakuan angklung jadi Warisan Budaya?",
      options: ["Pamaréntah Indonesia", "UNESCO", "PBB", "ASEAN"],
      correctAnswer: 1,
    },
    {
      question: "Naon anu dimaksud ku jaipongan?",
      options: [
        "Alat musik",
        "Kadaharan",
        "Tari tradisional Sunda",
        "Upacara adat",
      ],
      correctAnswer: 2,
    },
    {
      question: "Naon anu dimaksud ku sérén taun?",
      options: [
        "Pesta pernikahan",
        "Upacara syukuran sanggeus panén",
        "Pesta ulang tahun",
        "Upacara kematian",
      ],
      correctAnswer: 1,
    },
    {
      question: "Sabaraha jajar dina pantun Sunda?",
      options: ["Dua", "Tilu", "Opat", "Lima"],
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
      setFeedback("✓ Sampurna! Anjeun ahli budaya Sunda!");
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
      setFeedback("✗ Can salah! Baca deui caritana!");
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
        title="Warisan Budaya Sunda"
        level={20}
        score={score}
        timeElapsed={timeElapsed}
      >
        <div className="max-w-4xl mx-auto">
          {showStory ? (
            <div className="bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 rounded-2xl shadow-2xl p-8 mb-8 border-4 border-amber-200">
              <div className="text-center mb-6">
                <span className="text-5xl mb-4 block">🎭</span>
                <h2 className="text-4xl font-bold text-amber-900 mb-3">
                  {story.title}
                </h2>
                <p className="text-base text-amber-700 font-semibold">
                  Level Ahir - Puncak Pangaweruh
                </p>
                <div className="mt-4 inline-block px-6 py-2 bg-amber-200 rounded-full">
                  <span className="text-amber-800 font-bold">
                    🏆 LEVEL 20 - FINAL CHALLENGE
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-8 max-h-[450px] overflow-y-auto pr-2">
                {story.content.map((paragraph, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-amber-400"
                  >
                    <p
                      className="text-lg text-gray-800 mb-3 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: paragraph }}
                    />
                    <p
                      className="text-sm text-gray-500 italic border-l-4 border-amber-300 pl-4"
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
                  className="px-16 py-5 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-600 hover:via-orange-600 hover:to-red-600 text-white font-bold text-xl rounded-xl shadow-2xl transform hover:scale-105 transition animate-pulse"
                >
                  🎯 MIMITI SOAL AHIR 🎯
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600 font-semibold">
                    🏆 Soal {currentQuestion + 1} dari {questions.length} -
                    LEVEL AHIR
                  </span>
                  <button
                    onClick={() => setShowStory(true)}
                    className="text-sm text-amber-600 hover:text-amber-700 font-bold"
                  >
                    📖 Baca Deui Carita
                  </button>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 shadow-inner">
                  <div
                    className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 h-4 rounded-full transition-all duration-500 shadow-lg"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8 border-2 border-amber-300">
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
                            : "bg-amber-100 border-2 border-amber-500 text-amber-800"
                          : "bg-gray-50 border-2 border-gray-200 text-gray-700 hover:bg-amber-50 hover:border-amber-300"
                      } ${feedback ? "cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      <span className="inline-block w-8 h-8 bg-white rounded-full text-center leading-8 mr-4 text-sm font-bold">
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
                  className="px-10 py-4 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-600 hover:via-orange-600 hover:to-red-600 text-white font-bold text-lg rounded-lg transition shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ✓ CEK JAWABAN AHIR
                </button>
              </div>

              {feedback && (
                <div
                  className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 px-8 py-4 rounded-xl shadow-2xl text-xl font-bold animate-fade-in ${
                    feedback.includes("Sampurna")
                      ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white"
                      : "bg-gradient-to-r from-red-500 to-rose-500 text-white"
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
        level={20}
        onRetry={handleRetry}
      />
    </>
  );
}
