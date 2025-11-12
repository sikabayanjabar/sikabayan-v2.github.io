import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Gamepad2,
  Book,
  FolderOpen,
  ChevronLeft,
  ChevronRight,
  Star,
  ArrowUp,
  Mail,
  Phone,
  User,
  MessageSquare,
  Instagram,
  Facebook,
  Youtube,
  Github,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const heroImages = [
  "/assets/images/background/bg-1.png",
  "/assets/images/background/bg-2.png",
  "/assets/images/background/bg-3.png",
  "/assets/images/background/bg-4.png",
];

const testimonials = [
  {
    name: "Cucu Juariah, S.Pd. SD",
    role: "Kepala SDN Sukamulya",
    image: "/assets/images/testimoni/cucu.jpg",
    rating: 4,
    text: "Web SiKabayan adalah inovasi platform yang mentransformasi pembelajaran Aksara Sunda menjadi interaktif dan menyenangkan. Dengan memadukan pedagogi, teknologi, dan desain, produk ini terbukti efektif meningkatkan antusiasme siswa.",
  },
  {
    name: "Lusi Ayu Gustari, S.Pd.",
    role: "Pengawas Sekolah Dasar - Dinas Pendidikan Kota Tasikmalaya",
    image: "/assets/images/testimoni/lusi.jpg",
    rating: 5,
    text: "Platform pembelajaran digital ini secara modern dan lengkap menyajikan warisan luhur Aksara Sunda. Menjawab tantangan zaman, tim berhasil menciptakan desain yang relevan serta menarik untuk generasi sekarang.",
  },
];

export default function HomePage() {
  // Video Welcome State
  const [showWelcomeVideo, setShowWelcomeVideo] = useState(false);
  useEffect(() => {
    // Modal hanya muncul jika belum pernah akses homepage
    const hasVisited = localStorage.getItem("sikabayan_has_visited");
    if (!hasVisited) {
      setShowWelcomeVideo(true);
      localStorage.setItem("sikabayan_has_visited", "true");
    }
  }, []);
  useEffect(() => {
    if (showWelcomeVideo) {
      const timer = setTimeout(() => setShowWelcomeVideo(false), 6000);
      return () => clearTimeout(timer);
    }
  }, [showWelcomeVideo]);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitMessage({
          type: "success",
          text: data.message || "Pesan berhasil dikirim!",
        });
        setFormData({ name: "", phone: "", email: "", message: "" });
      } else {
        setSubmitMessage({
          type: "error",
          text: data.message || "Gagal mengirim pesan",
        });
      }
    } catch (error) {
      setSubmitMessage({
        type: "error",
        text: "Terjadi kesalahan. Silakan coba lagi.",
      });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitMessage(null), 5000);
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + heroImages.length) % heroImages.length
    );
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <div className="min-h-screen">
      {/* Video Welcome SIKABAYAN hanya untuk akses pertama kali */}
      {showWelcomeVideo && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            width: "100vw",
            height: "100vh",
            background: "white",
          }}
        >
          <video
            src="/assets/video/opening/Logo Sikabayan - Animasi 2.mp4"
            autoPlay
            muted
            playsInline
            style={{
              width: "100vw",
              height: "100vh",
              objectFit: "contain",
              background: "white",
              display: "block",
            }}
          />
        </div>
      )}

      {/* Hero Section - Full Width with Adjusted Height */}
      <section
        id="beranda"
        className="relative w-full overflow-hidden bg-gray-900"
        style={{ aspectRatio: "24 / 5" }}
      >
        {/* Carousel Container */}
        <div className="absolute inset-0 flex items-center gap-1 md:gap-2 px-1 md:px-2">
          {/* Previous Image (Left - 10%) */}
          <div className="w-[10%] h-[85%] md:h-[90%] relative opacity-40 rounded-sm md:rounded-md overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${
                  heroImages[
                    (currentSlide - 1 + heroImages.length) % heroImages.length
                  ]
                })`,
              }}
            />
          </div>

          {/* Active Image (Center - 80%) */}
          <div className="w-[80%] h-full relative rounded-sm md:rounded-md overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -100, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0"
                style={{
                  backgroundImage: `url(${heroImages[currentSlide]})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </AnimatePresence>
          </div>

          {/* Next Image (Right - 10%) */}
          <div className="w-[10%] h-[85%] md:h-[90%] relative opacity-40 rounded-sm md:rounded-md overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${
                  heroImages[(currentSlide + 1) % heroImages.length]
                })`,
              }}
            />
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-10 md:h-10 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full flex items-center justify-center text-white transition"
        >
          <ChevronLeft size={16} className="md:w-5 md:h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-10 md:h-10 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full flex items-center justify-center text-white transition"
        >
          <ChevronRight size={16} className="md:w-5 md:h-5" />
        </button>

        {/* Navigation Dots */}
        <div className="absolute bottom-2 md:bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5 md:gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full transition ${
                index === currentSlide ? "bg-white scale-125" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Explore Section */}
      <section className="py-12 md:py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-bold text-center mb-8 md:mb-12 text-gray-900 dark:text-white">
            JELAJAHI DUNIA SIKABAYAN
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
            <ExploreCard
              icon={<BookOpen size={32} className="md:w-10 md:h-10" />}
              title="E-MODULE"
              link="/learning"
              gradient="from-blue-500 to-cyan-500"
            />
            <ExploreCard
              icon={<Gamepad2 size={32} className="md:w-10 md:h-10" />}
              title="GAMES"
              link="/games"
              gradient="from-orange-500 to-red-500"
            />
            <ExploreCard
              icon={<Book size={32} className="md:w-10 md:h-10" />}
              title="STORY BOOK"
              link="/story-book"
              gradient="from-purple-500 to-pink-500"
            />
            <ExploreCard
              icon={<FolderOpen size={32} className="md:w-10 md:h-10" />}
              title="PORTOFOLIO"
              link="/profile"
              gradient="from-green-500 to-teal-500"
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimoni"
        className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden"
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">
            <span className="text-orange-500">Testimoni</span>{" "}
            <span className="text-gray-900">Pengguna</span>
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Apa kata mereka yang telah belajar aksara Sunda dengan Sikabayan
          </p>

          {/* Testimonial Slider */}
          <div className="max-w-4xl mx-auto relative">
            <div className="relative min-h-[400px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0"
                >
                  <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
                    {/* Author Info */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-orange-500">
                        <img
                          src={testimonials[currentTestimonial].image}
                          alt={testimonials[currentTestimonial].name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = `https://ui-avatars.com/api/?name=${testimonials[currentTestimonial].name}&background=f97316&color=fff`;
                          }}
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-gray-900">
                          {testimonials[currentTestimonial].name}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {testimonials[currentTestimonial].role}
                        </p>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex gap-1 mb-6 justify-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={24}
                          className={
                            i < testimonials[currentTestimonial].rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <p className="text-lg text-gray-700 italic leading-relaxed text-center">
                      "{testimonials[currentTestimonial].text}"
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition flex items-center justify-center text-gray-700 hover:text-orange-500"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition flex items-center justify-center text-gray-700 hover:text-orange-500"
            >
              <ChevronRight size={24} />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition ${
                    index === currentTestimonial
                      ? "bg-orange-500 scale-125"
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-8 max-w-2xl mx-auto mt-16">
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition">
              <div className="text-5xl font-bold text-orange-500 mb-2">2</div>
              <div className="text-gray-600 font-medium">Pengguna Aktif</div>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition">
              <div className="text-5xl font-bold text-orange-500 mb-2">95%</div>
              <div className="text-gray-600 font-medium">Kepuasan</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-blue-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Siap Memulai Petualangan Belajar?
          </h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            Bergabung dengan dunia sikabayan dan lestarikan budaya Sunda!
          </p>
          <Link
            to="/register"
            className="inline-block bg-white text-orange-500 font-bold text-lg px-10 py-4 rounded-full hover:shadow-2xl hover:scale-105 transition transform"
          >
            Daftar Sekarang
          </Link>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">
            <span className="text-orange-500">Kontak</span>{" "}
            <span className="text-gray-900 dark:text-white">Kami</span>
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 text-lg">
            TIM PENGEMBANG Sikabayan
          </p>

          {/* Team Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
            <TeamCard
              name="Angga Maulana, M.Pd"
              role="Project Manager"
              image="/assets/images/tim/angga.jpg"
            />
            <TeamCard
              name="Ema Astri Muliasari, M.Pd"
              role="Education Specialist"
              image="/assets/images/tim/emaa.jpg"
            />
            <TeamCard
              name="Chita Yunita, S.Pd"
              role="Education Specialist"
              image="/assets/images/tim/chita.jpg"
            />
            <TeamCard
              name="Iman Ahmad Bunyamin, S.T"
              role="Web Developer"
              image="/assets/images/tim/iman.jpg"
            />
            <TeamCard
              name="Miftah Nurjamil, A.Md"
              role="Web Developer"
              image="/assets/images/tim/miftah.jpg"
            />
            <TeamCard
              name="Nurul Iman, S.Pd"
              role="Graphic Designer"
              image="/assets/images/tim/nurul.jpg"
            />
            <TeamCard
              name="Ade Irma Tripani, S.Pd"
              role="Language Expert"
              image="/assets/images/tim/adel.jpg"
            />
            <TeamCard
              name="Cucu Suminar, S.Pd"
              role="Language Expert"
              image="/assets/images/tim/cucu.jpg"
            />
            <TeamCard
              name="Hidayatul Anwar, S.Pd"
              role="Bureaucracy & Law"
              image="/assets/images/tim/hidayat.jpg"
            />
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-16 md:py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
            {/* Hubungi Kami Form */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                Hubungi Kami
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Ada pertanyaan atau saran? Jangan ragu untuk menghubungi kami!
              </p>

              {submitMessage && (
                <div
                  className={`mb-4 p-4 rounded-lg ${
                    submitMessage.type === "success"
                      ? "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200"
                      : "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200"
                  }`}
                >
                  {submitMessage.text}
                </div>
              )}

              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="relative">
                    <User
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Nama Lengkap"
                      required
                      className="w-full pl-12 pr-4 py-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    />
                  </div>
                  <div className="relative">
                    <Phone
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="No HP"
                      required
                      pattern="[0-9]+"
                      title="Hanya boleh diisi dengan angka"
                      onInput={(e) => {
                        e.currentTarget.value = e.currentTarget.value.replace(
                          /[^0-9]/g,
                          ""
                        );
                      }}
                      className="w-full pl-12 pr-4 py-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="relative">
                  <Mail
                    className="absolute left-4 top-4 text-gray-400"
                    size={20}
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email"
                    required
                    pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                    title="Masukkan email yang valid (contoh: nama@email.com)"
                    className="w-full pl-12 pr-4 py-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                  />
                </div>

                <div className="relative">
                  <MessageSquare
                    className="absolute left-4 top-4 text-gray-400"
                    size={20}
                  />
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Pesan Anda"
                    rows={5}
                    required
                    className="w-full pl-12 pr-4 py-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none resize-none text-gray-900 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-all shadow-lg hover:shadow-xl"
                >
                  {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
                </button>
              </form>
            </div>

            {/* Informasi Kontak */}
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                  Informasi Kontak
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Temukan kami di berbagai platform media sosial!
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <a
                    href="mailto:info@sikabayan.com"
                    className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition border-l-4 border-orange-500"
                  >
                    <Mail
                      className="text-orange-500 flex-shrink-0 mt-1"
                      size={24}
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                        Email
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        info@sikabayan.com
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://instagram.com/sikabayan.id"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition border-l-4 border-pink-500"
                  >
                    <Instagram
                      className="text-pink-500 flex-shrink-0 mt-1"
                      size={24}
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                        Instagram
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        @sikabayan.id
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://facebook.com/sikabayan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition border-l-4 border-blue-600"
                  >
                    <Facebook
                      className="text-blue-600 flex-shrink-0 mt-1"
                      size={24}
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                        Facebook
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Sikabayan
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://youtube.com/@sikabayan_official"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition border-l-4 border-red-600"
                  >
                    <Youtube
                      className="text-red-600 flex-shrink-0 mt-1"
                      size={24}
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                        YouTube
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Sikabayan Official
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Ikuti Kami */}
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 md:p-8">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 text-center">
                  Ikuti Kami
                </h3>
                <div className="flex justify-center gap-4">
                  <a
                    href="mailto:info@sikabayan.com"
                    className="w-12 h-12 bg-teal-500 hover:bg-orange-500 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 shadow-lg"
                    aria-label="Email"
                  >
                    <Mail size={20} />
                  </a>
                  <a
                    href="https://instagram.com/sikabayan.id"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-teal-500 hover:bg-pink-500 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 shadow-lg"
                    aria-label="Instagram"
                  >
                    <Instagram size={20} />
                  </a>
                  <a
                    href="https://facebook.com/sikabayan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-teal-500 hover:bg-blue-600 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 shadow-lg"
                    aria-label="Facebook"
                  >
                    <Facebook size={20} />
                  </a>
                  <a
                    href="https://tiktok.com/@sikabayan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-teal-500 hover:bg-black rounded-full flex items-center justify-center text-white transition-all hover:scale-110 shadow-lg"
                    aria-label="TikTok"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </a>
                  <a
                    href="https://youtube.com/@sikabayan_official"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-teal-500 hover:bg-red-600 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 shadow-lg"
                    aria-label="YouTube"
                  >
                    <Youtube size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-teal-500 to-cyan-600 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Brand Section */}
            <div>
              <h3 className="text-2xl font-bold mb-3">SIKABAYAN</h3>
              <p className="text-white/90 text-sm leading-relaxed">
                Platform pembelajaran Aksara Sunda interaktif untuk melestarikan
                budaya Sunda.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-3">Belajar</h4>
              <div className="space-y-2">
                <a
                  href="#beranda"
                  className="block text-white/90 hover:text-white transition text-sm"
                >
                  Materi
                </a>
                <Link
                  to="/games"
                  className="block text-white/90 hover:text-white transition text-sm"
                >
                  Games
                </Link>
                <a
                  href="#testimoni"
                  className="block text-white/90 hover:text-white transition text-sm"
                >
                  Progress
                </a>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-3">Tentang</h4>
              <div className="space-y-2">
                <a
                  href="#contact"
                  className="block text-white/90 hover:text-white transition text-sm"
                >
                  Tentang Kami
                </a>
                <a
                  href="#contact"
                  className="block text-white/90 hover:text-white transition text-sm"
                >
                  Kontak
                </a>
                <a
                  href="#"
                  className="block text-white/90 hover:text-white transition text-sm"
                >
                  Privasi
                </a>
              </div>
            </div>
          </div>

          {/* Social Media Icons */}
          <div className="flex justify-center gap-4 mb-8 pb-8 border-b border-white/20">
            <a
              href="mailto:info@sikabayan.com"
              className="w-10 h-10 bg-white/20 hover:bg-white hover:text-teal-600 rounded-full flex items-center justify-center transition-all hover:scale-110"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
            <a
              href="https://instagram.com/sikabayan.id"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/20 hover:bg-white hover:text-pink-500 rounded-full flex items-center justify-center transition-all hover:scale-110"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://facebook.com/sikabayan"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/20 hover:bg-white hover:text-blue-600 rounded-full flex items-center justify-center transition-all hover:scale-110"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href="https://github.com/sikabayan"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/20 hover:bg-white hover:text-gray-900 rounded-full flex items-center justify-center transition-all hover:scale-110"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-white/90 text-sm">
              Dibuat dengan <span className="text-red-400">❤️</span> untuk
              pelestarian budaya Sunda
            </p>
            <p className="text-white/80 text-xs mt-2">
              © 2025 SIKABAYAN. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 w-12 h-12 md:w-14 md:h-14 bg-gradient-to-r from-orange-500 to-blue-500 hover:from-orange-600 hover:to-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110"
            aria-label="Back to top"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

function ExploreCard({
  icon,
  title,
  link,
  gradient,
}: {
  icon: React.ReactNode;
  title: string;
  link: string;
  gradient: string;
}) {
  return (
    <Link to={link}>
      <motion.div
        whileHover={{ y: -10, scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`bg-gradient-to-br ${gradient} rounded-xl md:rounded-2xl p-4 md:p-6 text-white shadow-xl hover:shadow-2xl transition cursor-pointer`}
      >
        <div className="flex flex-col items-center justify-center gap-2 md:gap-3">
          <div className="text-white drop-shadow-lg">{icon}</div>
          <h3 className="font-bold text-sm md:text-base text-center">
            {title}
          </h3>
        </div>
      </motion.div>
    </Link>
  );
}

function TeamCard({
  name,
  role,
  image,
}: {
  name: string;
  role: string;
  image: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition overflow-hidden"
    >
      <div className="aspect-square overflow-hidden bg-gray-200 dark:bg-gray-700">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
              name
            )}&background=f97316&color=fff&size=300`;
          }}
        />
      </div>
      <div className="p-4 text-center">
        <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-1">
          {name}
        </h4>
        <p className="text-gray-600 dark:text-gray-400 text-xs">{role}</p>
      </div>
    </motion.div>
  );
}
