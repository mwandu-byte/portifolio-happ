import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Skills", path: "/skills" },
    { name: "Gallery", path: "/gallery" }, // new
    { name: "Contact", path: "/contact" },
  ];

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <nav className="bg-gradient-to-r from-purple-600 to-pink-500 text-white fixed top-0 left-0 w-full z-50 shadow-md px-6 md:px-16 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo / Name */}
        <h1 className="text-xl font-bold">Happyness Portfolio</h1>

        {/* Desktop Menu */}
        <ul className="hidden sm:flex items-center space-x-6">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className="hover:text-pink-200 transition-colors duration-300"
              >
                {link.name}
              </Link>
            </li>
          ))}

          {/* Dark Mode Toggle Icon */}
          <li>
            <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-purple-700 transition">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </li>
        </ul>

        {/* Mobile Menu Toggle + Dark Mode */}
        <div className="flex items-center sm:hidden space-x-2">
          <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-purple-700 transition">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-1 rounded-md hover:bg-purple-700 transition"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="sm:hidden flex flex-col items-start space-y-3 py-4 px-6 bg-purple-600">
          {links.map((link) => (
            <li key={link.name} className="w-full">
              <Link
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="block w-full hover:text-pink-200 transition-colors duration-300"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
