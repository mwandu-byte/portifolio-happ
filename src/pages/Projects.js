import React, { useState } from "react";
import { motion as Motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Portfolio Website",
      description: "A personal portfolio website to showcase my projects and skills.",
      imageUrl: "/images/portfolio.png",
      github: "https://github.com/happier33/portfolio",
      liveDemo: "https://happier33.github.io/portfolio/",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
      category: "Frontend",
      date: "2025"
    },

    {
      id: 2,
      title: "karatu Website",
      description: "A website for karatu college with structured navigation and responsive design.",
      imageUrl: "/images/krtwebsite.png",
      github: "https://github.com/happier33/portfolio",
      liveDemo: "https://karatuwebsite.netlify.app/",
      tech: ["HTML", "CSS", "JavaScript"],
      category: "Frontend",
      date: "2025"
    },

    {
      id: 3,
      title: "SAINCRAFT TECHNOLOGIES POSTERS",
      description: "A collection of posters designed for Saincraft events and promotions.",
      imageUrl: "/images/saincraft.png",
      github: "#",
      liveDemo: "https://www.instagram.com/mwandu_dev507",
      tech: ["Adobe Photoshop"],
      category: "Design",
      date: "2025"
    },
  ];
  const categories = ["All", "Frontend", "Design"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (

        <section className="px-4 py-8 my-11 max-w-7xl mx-auto">
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6 text-center">
          My Projects
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-10">
          A showcase of my work in web development and design.
        </p>
        {/* Category Filters */}
        <div className="flex justify-center mb-8 space-x-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                selectedCategory === category
                  ? "bg-purple-600 text-white dark:bg-pink-400 dark:text-gray-900"
                  : "bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects
            .filter((project) =>
              selectedCategory === "All" ? true : project.category === selectedCategory
            )
            .map((project) => (
              <Motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"
              >
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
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
              </Motion.div>
            ))}
        </div>
      </Motion.div>
    </section>
  );
}
