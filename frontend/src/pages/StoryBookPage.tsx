import { useState, useEffect } from "react";
import {
  Book,
  Search,
  Globe,
  Bookmark,
  BookOpen,
  Download,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";

interface Book {
  id: number;
  filename: string;
  title: string;
  language: "sunda" | "indonesia";
  category: "dongeng" | "sejarah" | "budaya";
  description: string;
  coverUrl?: string;
}

export default function StoryBookPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [books, setBooks] = useState<Book[]>([]);
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([]);

  // Sample data - replace with API call
  useEffect(() => {
    const booksData: Book[] = [
      {
        id: 1,
        filename: "misteri-batu-di-situ-gede.pdf",
        title: "Misteri Batu di Situ Gede",
        language: "sunda",
        category: "dongeng",
        description:
          "Cerita tentang misteri batu di Situ Gede yang penuh dengan legenda dan keajaiban",
      },
      {
        id: 2,
        filename: "galunggung.pdf",
        title: "Gunung Galunggung",
        language: "sunda",
        category: "sejarah",
        description: "Sejarah dan legenda Gunung Galunggung di Tasikmalaya",
      },
      {
        id: 3,
        filename: "sangkuriang.pdf",
        title: "Sangkuriang",
        language: "sunda",
        category: "dongeng",
        description:
          "Legenda Sangkuriang dan asal mula Gunung Tangkuban Perahu",
      },
      {
        id: 4,
        filename: "lutung-kasarung.pdf",
        title: "Lutung Kasarung",
        language: "sunda",
        category: "dongeng",
        description: "Kisah Lutung Kasarung yang terkenal dalam budaya Sunda",
      },
      {
        id: 5,
        filename: "sejarah-pajajaran.pdf",
        title: "Sejarah Kerajaan Pajajaran",
        language: "indonesia",
        category: "sejarah",
        description: "Sejarah lengkap Kerajaan Pajajaran dan kejayaannya",
      },
      {
        id: 6,
        filename: "budaya-sunda.pdf",
        title: "Kebudayaan Sunda",
        language: "indonesia",
        category: "budaya",
        description: "Pengenalan lengkap tentang kebudayaan dan tradisi Sunda",
      },
      {
        id: 7,
        filename: "ciung-wanara.pdf",
        title: "Ciung Wanara",
        language: "sunda",
        category: "sejarah",
        description: "Kisah heroik Prabu Ciung Wanara dalam sejarah Sunda",
      },
    ];
    setBooks(booksData);
    setFilteredBooks(booksData);
  }, []);

  // Filter books based on search and filter
  useEffect(() => {
    let filtered = books;

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (book) =>
          book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          book.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply category/language filter
    if (activeFilter !== "all") {
      filtered = filtered.filter(
        (book) =>
          book.language === activeFilter || book.category === activeFilter
      );
    }

    setFilteredBooks(filtered);
  }, [searchQuery, activeFilter, books]);

  const stats = {
    totalBooks: books.length,
    languages: [...new Set(books.map((book) => book.language))].length,
    categories: [...new Set(books.map((book) => book.category))].length,
  };

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: string } = {
      dongeng: "🧚",
      sejarah: "🏛️",
      budaya: "🎭",
    };
    return icons[category] || "📖";
  };

  const getLanguageIcon = (language: string) => {
    return language === "sunda" ? "🇮🇩" : "🌐";
  };

  const openBook = (book: Book) => {
    // Open book in a new tab with specific window features to prevent IDM interception
    const viewerUrl = `/flipbook-viewer?file=${encodeURIComponent(
      book.filename
    )}&title=${encodeURIComponent(book.title)}`;

    // Open in new window with features that may help prevent IDM
    const newWindow = window.open(viewerUrl, "_blank", "noopener,noreferrer");

    // Focus the new window
    if (newWindow) {
      newWindow.focus();
    }
  };

  return (
    <>
      <Sidebar />
      <div className="flex-1 ml-0 md:ml-64 transition-all duration-300">
        <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-50 py-8 px-4 md:px-8">
          {/* Header */}
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border-t-4 border-cyan-500 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-sky-600"></div>

              <div className="text-center mb-6">
                <h1 className="text-4xl font-bold text-gray-800 mb-3">
                  <span className="text-5xl mr-3">📚</span>
                  Perpustakaan Story Book
                </h1>
                <p className="text-lg text-gray-600">
                  Koleksi cerita dan dongeng dalam bahasa Sunda untuk memperkaya
                  literasi budaya
                </p>
              </div>

              {/* Stats */}
              <div className="flex justify-center gap-8 flex-wrap">
                <div className="flex items-center gap-3 text-gray-700">
                  <Book className="w-5 h-5 text-cyan-600" />
                  <span>
                    <span className="font-bold text-xl text-cyan-600">
                      {stats.totalBooks}
                    </span>{" "}
                    Buku
                  </span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Globe className="w-5 h-5 text-cyan-600" />
                  <span>
                    <span className="font-bold text-xl text-cyan-600">
                      {stats.languages}
                    </span>{" "}
                    Bahasa
                  </span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Bookmark className="w-5 h-5 text-cyan-600" />
                  <span>
                    <span className="font-bold text-xl text-cyan-600">
                      {stats.categories}
                    </span>{" "}
                    Kategori
                  </span>
                </div>
              </div>
            </div>

            {/* Search and Filter */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              {/* Search Box */}
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari judul buku atau cerita..."
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-800 focus:outline-none focus:border-cyan-500 focus:bg-white transition-all"
                />
              </div>

              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveFilter("all")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeFilter === "all"
                      ? "bg-cyan-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Semua Buku
                </button>
                <button
                  onClick={() => setActiveFilter("sunda")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeFilter === "sunda"
                      ? "bg-cyan-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Bahasa Sunda
                </button>
                <button
                  onClick={() => setActiveFilter("indonesia")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeFilter === "indonesia"
                      ? "bg-cyan-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Bahasa Indonesia
                </button>
                <button
                  onClick={() => setActiveFilter("dongeng")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeFilter === "dongeng"
                      ? "bg-cyan-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Dongeng
                </button>
                <button
                  onClick={() => setActiveFilter("sejarah")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeFilter === "sejarah"
                      ? "bg-cyan-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Sejarah
                </button>
                <button
                  onClick={() => setActiveFilter("budaya")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeFilter === "budaya"
                      ? "bg-cyan-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Budaya
                </button>
              </div>
            </div>

            {/* Books Grid */}
            {filteredBooks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBooks.map((book) => (
                  <div
                    key={book.id}
                    className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
                    onClick={() => openBook(book)}
                  >
                    {/* Book Cover */}
                    <div className="h-64 bg-gradient-to-br from-cyan-500 to-sky-600 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-10 left-10 w-4 h-4 bg-white rounded-full"></div>
                        <div className="absolute top-20 right-20 w-3 h-3 bg-white rounded-full"></div>
                        <div className="absolute bottom-10 left-20 w-2 h-2 bg-white rounded-full"></div>
                        <div className="absolute bottom-20 right-10 w-3 h-3 bg-white rounded-full"></div>
                      </div>
                      <BookOpen className="w-20 h-20 text-white relative z-10 group-hover:scale-110 transition-transform" />
                    </div>

                    {/* Book Info */}
                    <div className="p-5">
                      <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-cyan-600 transition-colors">
                        {book.title}
                      </h3>

                      <div className="flex flex-col gap-2 mb-4">
                        {/* Language Badge */}
                        <div className="inline-flex items-center gap-2 w-fit px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                          <span>{getLanguageIcon(book.language)}</span>
                          <span>
                            {book.language === "sunda"
                              ? "Bahasa Sunda"
                              : "Bahasa Indonesia"}
                          </span>
                        </div>

                        {/* Category Badge */}
                        <div className="inline-flex items-center gap-2 w-fit px-3 py-1 bg-cyan-50 border border-cyan-200 rounded-full text-sm text-cyan-700">
                          <span>{getCategoryIcon(book.category)}</span>
                          <span className="capitalize">{book.category}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {book.description}
                      </p>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openBook(book);
                          }}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-cyan-500 text-white rounded-lg font-semibold hover:bg-cyan-600 transition-colors"
                        >
                          <BookOpen className="w-4 h-4" />
                          Baca Buku
                        </button>
                        <button
                          disabled
                          className="px-4 py-2 bg-gray-100 text-gray-400 rounded-lg cursor-not-allowed"
                          title="Fitur unduh sedang dalam pengembangan"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="text-center py-16">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-400 mb-2">
                  Tidak ada buku yang ditemukan
                </h3>
                <p className="text-gray-500">
                  Coba ubah kata kunci pencarian atau filter yang dipilih
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
