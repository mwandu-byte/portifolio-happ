// ... (imports and other code unchanged)

// Gallery Card Component
const GalleryCard = ({ image, onClick }) => (
  <motion.div
    className="relative cursor-pointer overflow-hidden rounded-xl shadow-lg group"
    variants={cardVariants}
    initial="hidden"
    animate="visible"
    exit="exit"
    layout
    whileHover={{ scale: 1.05 }}
    onClick={() => onClick(image)}
  >
    <motion.img
      src={image.src}
      alt={image.caption}
      className="w-full h-40 sm:h-64 object-cover transition-transform duration-500 group-hover:scale-110"
      // h-40 for mobile, h-64 for sm+
    />
    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-end">
      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent text-white p-2 sm:p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="font-semibold text-sm sm:text-base">{image.caption}</h3>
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
    className={`absolute ${direction === "left" ? "left-2 sm:left-4" : "right-2 sm:right-4"} top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 sm:p-3 rounded-full hover:bg-purple-600 transition-colors`}
    onClick={onClick}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    style={{ zIndex: 10 }}
  >
    {direction === "left" ? (
      <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
    ) : (
      <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    )}
  </motion.button>
);

export default function Gallery() {
  // ... (state and logic unchanged)

  return (
    <section className="px-2 sm:px-6 md:px-16 py-8 sm:py-16 max-w-6xl mx-auto space-y-8 sm:space-y-12">
      {/* Header */}
      <motion.div
        className="text-center sm:text-left mb-6 sm:mb-8"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="text-2xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 mb-2">
          Gallery
        </h2>
        <div className="w-12 sm:w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto sm:mx-0 rounded-full mb-3 sm:mb-4" />
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-xs sm:text-base max-w-full">
          Welcome to the Gallery! Explore memorable moments from tech experiences, collaborative projects, and learning journeys. Each snapshot captures creativity, teamwork, and the energy of problem-solving in action. <span className="font-semibold">(#African Child Academy)</span>
        </p>
      </motion.div>

      {/* Categories */}
      <motion.div className="flex flex-wrap gap-2 sm:gap-4 mb-6 sm:mb-8">
        {categories.map((cat) => (
          <CategoryButton key={cat} category={cat} active={activeCategory === cat} onClick={() => setActiveCategory(cat)} />
        ))}
      </motion.div>

      {/* Gallery Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        layout
      >
        <AnimatePresence mode="popLayout">
          {filteredImages.map((img, i) => (
            <GalleryCard key={img.src} image={img} onClick={openLightbox} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && currentImage && (
          <motion.div
            className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 px-2"
            onClick={closeLightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-md sm:max-w-4xl mx-auto"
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
                className="absolute -top-10 right-0 text-white p-2 rounded-full hover:text-pink-400 text-2xl sm:text-3xl"
                onClick={closeLightbox}
                style={{ zIndex: 20 }}
              >
                ✕
              </motion.button>

              <motion.img
                src={currentImage.src}
                alt={currentImage.caption}
                className="w-full max-h-[60vh] sm:max-h-[80vh] object-contain rounded-lg shadow-2xl"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.4 }}
              />

              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-3 sm:p-6 text-white rounded-b-lg">
                <h3 className="text-base sm:text-xl font-bold">{currentImage.caption}</h3>
                <p className="text-xs sm:text-sm mt-1 opacity-80">Category: {currentImage.category}</p>
              </div>
            </motion.div>

            {/* Dots */}
            <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 flex space-x-1 sm:space-x-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${currentImage.src === img.src ? "bg-white" : "bg-gray-500"}`}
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
