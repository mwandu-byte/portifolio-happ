import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Import poster images
import poster1 from "../assets/poster1.jpg";
import poster2 from "../assets/poster2.jpg";
import poster3 from "../assets/poster3.jpg";
import poster4 from "../assets/poster4.jpg";
import karatu from "../assets/karatu.jpeg";
import weather from "../assets/Weather.jpg";
import portfolio from "../assets/portfolio.png";
import saincraft from "../assets/saincraftt.jpg";


export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Portfolio Website",
      description: "A personal portfolio website to showcase my projects and skills.",
      imageUrl:portfolio,
      github: "https://github.com/happier33/portfolio",
      liveDemo: "https://happier33.github.io/portfolio/",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
      category: "frontend",
      date: "2025",
    },
    {
      id: 2,
      title: "Karatu Website",
      description: "A website for Karatu College with structured navigation and responsive design.",
      imageUrl: karatu,
      github: "https://github.com/happier33/portfolio",
      liveDemo: "https://karatuwebsite.netlify.app/",
      tech: ["HTML", "CSS", "JavaScript"],
      category: "frontend",
      date: "2025",
    },


{
      id: 3,
      title: "Weather",
      description: "A simple and reliable weather app that helps you check real-time weather conditions for any region worldwide..",
      imageUrl: weather,
      github: "https://github.com/happier33/portfolio",
      liveDemo: "https://weather-happie.netlify.app/",
      tech: ["React", "Tailwind CSS", "Weather API"],
      category: "frontend",
      date: "2025",
    },

{
  id: 4,
      title: "Company Profile - Saincraft Technologies",
      description: "A detailed company profile designed for Saincraft Technologies, highlighting services, vision, and brand identity in a clean professional format.",
      imageUrl: "public/companyProfile.pdf",
      github: "https://github.com/happier33/portfolio",
      liveDemo: "https://weather-happie.netlify.app/",
      tech: ["Canva Pro"],
      category: "design",
      date: "2025",
    },


    {
      id: 5,
      title: "Saincraft Technologies Posters",
      description: "A collection of posters designed for Saincraft events and promotions.",
      imageUrl: [poster1, poster2, poster3, poster4,saincraft], // array of images
      github: "#",
      liveDemo: "https://www.instagram.com/mwandu_dev507",
      tech: ["Adobe Photoshop"],
      category: "design",
      date: "2025",
    },
  ];



  

  const categories = ["all", "frontend", "design"];
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  // Container variants for stagger
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  // Card variants for fade + lift
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  const CategoryButton = ({ category, active, onClick }) => (
    <motion.button
      className={`px-4 sm:px-5 py-2 sm:py-3 rounded-xl font-medium capitalize transition-all duration-300 text-sm sm:text-base ${
        active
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

  return (
    <section className="px-4 sm:px-6 md:px-16 py-16 max-w-6xl mx-auto space-y-12">
      {/* Showcase Card */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 mb-2">
          My Projects
        </h2>
        <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-4" />
        <p className="text-gray-700 dark:text-gray-300 text-left leading-relaxed text-sm sm:text-base max-w-2xl">
          Explore my works in web development and design that highlight creativity,
          problem-solving, and growth through real-world projects.
        </p>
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

      {/* Projects Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden group"
              variants={cardVariants}
              whileHover={{ scale: 1.03, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
            >
              {/* Horizontal scroll for multiple images */}
              {Array.isArray(project.imageUrl) ? (
                <div className="flex overflow-x-auto gap-2 p-2">
                  {project.imageUrl.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`${project.title} poster ${idx + 1}`}
                      className="h-48 w-auto object-cover rounded flex-shrink-0"
                    />
                  ))}
                </div>
              ) : (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              )}

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm"
                    >
                      {tech}
                     </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-600 dark:text-pink-400 hover:underline"
                    >
                      GitHub
                    </a>
                  )}
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-600 dark:text-pink-400 hover:underline"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
