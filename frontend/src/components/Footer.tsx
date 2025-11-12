import { Link } from "react-router-dom";
import { Github, Mail, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-display font-bold text-xl text-primary-600 mb-4">
              SIKABAYAN
            </h3>
            <p className="text-sm text-gray-600">
              Platform pembelajaran Aksara Sunda interaktif untuk melestarikan
              budaya Sunda.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Belajar</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="/learning" className="hover:text-primary-600">
                  Materi
                </Link>
              </li>
              <li>
                <Link to="/games" className="hover:text-primary-600">
                  Games
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-primary-600">
                  Progress
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold mb-4">Tentang</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="/about" className="hover:text-primary-600">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary-600">
                  Kontak
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-primary-600">
                  Privasi
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Ikuti Kami</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 bg-white rounded-lg hover:bg-primary-50 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-white rounded-lg hover:bg-primary-50 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-600">
          <p className="flex items-center justify-center gap-1">
            Dibuat dengan{" "}
            <Heart className="w-4 h-4 text-red-500 fill-red-500" /> untuk
            pelestarian budaya Sunda
          </p>
          <p className="mt-2">© 2025 SIKABAYAN. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
