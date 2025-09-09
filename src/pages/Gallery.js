import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ✅ Static images
import Event1 from "../assets/Event1.jpg";
import Event2 from "../assets/Event2.jpg";
import Event3 from "../assets/Event3.jpg";
import Event4 from "../assets/Event4.jpg";
import Event5 from "../assets/Event5.jpg";
import Event7 from "../assets/Event7.jpg";
import Event8 from "../assets/Event8.jpg";
import Event9 from "../assets/Event9.jpg";
import Event10 from "../assets/Event10.jpg";
import Event11 from "../assets/Event11.jpg";

const images = [
  { src: Event1, caption: "Teamwork & Laughter", category: "workshop" },
  { src: Event2, caption: "Focused & Inspired", category: "workshop" },
  { src: Event3, caption: "Memories that last", category: "celebration" },
  { src: Event4, caption: "Hands-On Collaboration", category: "workshop" },
  { src: Event5, caption: "Engaged & Learning", category: "learning" },
  { src: Event7, caption: "Sharing Knowledge", category: "learning" },
  { src: Event8, caption: "Vibrant Moments", category: "celebration" },
  { src: Event9, caption: "Personal Branding Insights", category: "learning" },
  { src: Event10, caption: "Celebrating 5 Years of African Child Projects", category: "celebration" },
  { src: Event11, caption: "Hands on Practical-Training (Tamisemi Ddm)", category: "workshop" },
];

const categories = ["all", "workshop", "learning", "celebration"];

const containerVariants = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// Category Button Component
const CategoryButton = ({ category, active, onClick }) => (
  <motion.button
    className={`px-4 sm:px-5 py-2 sm:py-3 rounded-xl font-medium capitalize transition-all duration-300 text-sm sm:text-base ${active
        ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg"
        : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 shadow-md"
      }`}
    onClick={onClick}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    {category}
  </motion.button>
);

// Gallery Card Component
const GalleryCard = ({ image, onClick }) => (
  <motion.div
    className="relative cursor-pointer overflow-hidden rounded-xl shadow-lg group"
    variants={cardVariants}
    whileHover={{ scale: 1.05 }}
    onClick={() => onClick(image)}
  >
    <motion.img
      src={image.src}
      alt={image.caption}
      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-end">
      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent text-white p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="font-semibold">{image.caption}</h3>
        <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-1 block">
          Click to enlarge
        </span>
      </div>
    </div>
  </motion.div>
);

// Navigation Button for Lightbox
const NavButton = ({ direction, onClick }) => (
  <motion.button
    className={`absolute ${direction === "left" ? "left-4" : "right-4"} top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-purple-600 transition-colors`}
    onClick={onClick}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
  >
    {direction === "left" ? (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
    ) : (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    )}
  </motion.button>
);

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openLightbox = (image) => {
    setCurrentImage(image);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setCurrentImage(null);
    document.body.style.overflow = "unset";
  };

  const navigate = (dir) => {
    const currentIndex = images.findIndex((img) => img.src === currentImage.src);
    const newIndex = (currentIndex + (dir === "next" ? 1 : -1) + images.length) % images.length;
    setCurrentImage(images[newIndex]);
  };

  const filteredImages =
    activeCategory === "all" ? images : images.filter((img) => img.category === activeCategory);

  return (
    <section className="px-4 sm:px-6 md:px-16 py-16 max-w-6xl mx-auto space-y-12">
      {/* Header */}
      <motion.div
        className={`sticky top-0 z-30 py-4 mb-8 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 rounded-b-xl shadow-md transition-all ${isScrolled ? "pt-2 pb-3" : "pt-4 pb-4"
          }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
      >
        {/* Title */}
        <div className="text-center sm:text-left mb-4 px-2 sm:px-0">
          <motion.h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 mb-2">
            Gallery
          </motion.h2>
          <motion.div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto sm:mx-0 rounded-full" />
        </div>

        {/* Description */}
        <motion.p className="text-gray-700 dark:text-gray-300 text-center sm:text-left px-2 sm:px-0 leading-relaxed text-sm sm:text-base max-w-full">
          Welcome to the Gallery! Explore memorable moments from tech experiences, collaborative projects, and learning journeys. Each snapshot captures creativity, teamwork, and the energy of problem-solving in action. <span className="font-semibold">(#African Child Academy)</span>
        </motion.p>
      </motion.div>

      {/* Categories */}
      <motion.div className="flex flex-wrap text-left gap-3 sm:gap-4 mb-8">
        {categories.map((cat) => (
          <CategoryButton
            key={cat}
            category={cat}
            active={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
          />
        ))}
      </motion.div>

      {/* Gallery Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        key={activeCategory}
      >
        <AnimatePresence mode="wait">
          {filteredImages.map((img, i) => (
            <GalleryCard key={i} image={img} onClick={openLightbox} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && currentImage && (
          <motion.div
            className="fixed inset-0 bg-black/95 flex items-center justify-center z-50"
            onClick={closeLightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative max-w-4xl w-full mx-4"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 15 }}
              onClick={(e) => e.stopPropagation()}
            >
              <NavButton direction="left" onClick={() => navigate("prev")} />
              <NavButton direction="right" onClick={() => navigate("next")} />

              {/* Close */}
              <motion.button
                className="absolute -top-12 right-0 text-white p-2 rounded-full hover:text-pink-400"
                onClick={closeLightbox}
              >
                ✕
              </motion.button>

              <motion.img
                src={currentImage.src}
                alt={currentImage.caption}
                className="w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />

              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 text-white rounded-b-lg">
                <h3 className="text-xl font-bold">{currentImage.caption}</h3>
                <p className="text-sm mt-1 opacity-80">Category: {currentImage.category}</p>
              </div>
            </motion.div>

            {/* Dots */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  className={`w-3 h-3 rounded-full ${currentImage.src === img.src ? "bg-white" : "bg-gray-500"
                    }`}
                  onClick={() => setCurrentImage(img)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
