import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, Mail, Phone, MapPin, BookOpen, Award, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Event1 from "../assets/Event1.jpg";
import Event2 from "../assets/Event2.jpg";
import Event3 from "../assets/Event3.jpg";
import profile1 from "../assets/profile1.jpg";

export default function About() {
  const [modalImage, setModalImage] = useState(null);
  const navigate = useNavigate();

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const skillVariants = {
    hover: { scale: 1.05, transition: { duration: 0.2 } }
  };

  const skills = [
    "React",
    "Tailwind CSS",
    "JavaScript",
    "Photoshop",
    "Illustrator",
    "Figma",
    "Git & GitHub"
  ];

  const highlights = [
    { src: Event1, caption: "Shared laughter in teamwork" },
    { src: Event2, caption: "Connected minds" },
    { src: Event3, caption: "Moments that inspire" },
  ];

  return (
    <section className="px-6 md:px-16 py-16 space-y-12 max-w-6xl mx-auto">
      {/* Top Section: Profile & Right Column */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        className="flex flex-col md:flex-row md:space-x-10 space-y-10 md:space-y-0"
      >
        {/* Left Column: Profile Card */}
        <motion.div
          variants={cardVariants}
          className="md:w-1/2 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 flex flex-col items-center space-y-8"
        >
          {/* Profile Picture */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative w-40 h-40 rounded-full overflow-hidden shadow-2xl ring-4 ring-purple-100 dark:ring-purple-900/50"
          >
            <img
              src={profile1}
              alt="Happyness Moshi"
              className="w-full h-full object-cover object-[54%_30%]"
            />
            <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white p-2 rounded-full shadow-lg">
              <Award size={20} />
            </div>
          </motion.div>

          {/* Name & Role */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-center space-y-1">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Happyness Moshi</h2>
            <p className="text-purple-600 dark:text-pink-400 font-semibold">Frontend Developer & Graphic Designer</p>
          </motion.div>

          {/* Contact Info */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="space-y-3 bg-gray-50 dark:bg-gray-700/30 p-4 rounded-xl w-full">
            <div className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
              <Mail className="text-purple-600 dark:text-pink-400 flex-shrink-0" size={18} />
              <span>happynessmoshi61@email.com</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
              <Phone className="text-purple-600 dark:text-pink-400 flex-shrink-0" size={18} />
              <span>+255 689 895 701</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
              <MapPin className="text-purple-600 dark:text-pink-400 flex-shrink-0" size={18} />
              <span>Dodoma, Tanzania</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
              <BookOpen className="text-purple-600 dark:text-pink-400 flex-shrink-0" size={18} />
              <span>BSc in ICT – St John's University of Tanzania</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
              <Users className="text-purple-600 dark:text-pink-400 flex-shrink-0" size={18} />
              <span className="font-medium">Experience:</span>
              <span>2+ Years</span>
            </div>
          </motion.div>

          {/* Key Skills */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="w-full space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white text-xl">Key Skills</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map(skill => (
                <motion.div
                  key={skill}
                  variants={skillVariants}
                  whileHover="hover"
                  className="px-4 py-2 bg-purple-100 dark:bg-purple-700 text-purple-700 dark:text-white rounded-full text-sm font-medium shadow-sm"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>

        </motion.div>

        {/* Right Column: About & Journey */}
        <motion.div initial="hidden" animate="visible" variants={cardVariants} transition={{ delay: 0.2 }} className="md:w-1/2 flex flex-col gap-6">
          {/* About Me */}
          <motion.div variants={cardVariants} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">About Me</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              I’m a passionate Frontend Developer and Graphic Designer who enjoys building interactive, user-friendly, and visually appealing digital experiences. I focus on blending creativity and technology to craft solutions that have real impact.
            </p>
          </motion.div>

          {/* My Journey */}
          <motion.div variants={cardVariants} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">My Journey in Tech</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2">
              My passion for technology began at Ordinary Level studying IT. Today, I’m pursuing a BSc in ICT at St John’s University of Tanzania while building my skills in frontend development and design.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2">
              I enjoy exploring new tools, staying updated with trends, and applying them to projects that solve real-world problems.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Outside coding and design, I contribute to open-source projects, attend bootcamps, and network with other professionals.
            </p>
          </motion.div>

          {/* Education */}
          <motion.div variants={cardVariants} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <BookOpen className="text-purple-600 dark:text-pink-400" size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Education</h2>
            </div>
            <div className="pl-4 border-l-2 border-purple-600 dark:border-pink-400 mt-4 space-y-2">
              <div>
                <p className="text-purple-600 dark:text-pink-400 font-semibold">2023 – 2026</p>
                <p className="text-gray-900 dark:text-white font-medium text-lg">Bachelor of Science in Information and Communication Technology (BSc ICT)</p>
                <p className="text-gray-700 dark:text-gray-300">St John's University of Tanzania</p>
                <p className="text-gray-500 dark:text-gray-400 italic mt-1">Currently pursuing with passion and continuous growth</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Highlights */}
      <motion.div initial="hidden" animate="visible" variants={cardVariants} transition={{ delay: 0.6 }} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-6">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Highlights</h2>
        <p className="text-gray-700 dark:text-gray-300">
          Memorable moments from bootcamps, tech events, and collaborations.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              className="relative h-40 rounded-xl overflow-hidden cursor-pointer group"
              whileHover={{ scale: 1.05 }}
              onClick={() => setModalImage(item.src)}
            >
              <img src={item.src} alt={`Event ${idx + 1}`} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute bottom-0 left-0 w-full bg-black/40 text-white text-sm font-semibold px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {item.caption}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:shadow-lg transition-all w-fit flex items-center space-x-2"
          onClick={() => navigate("/gallery")}
        >
          <span>View All Highlights</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </motion.button>
      </motion.div>

      {/* Modal for Fullscreen Image */}
      {modalImage && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" onClick={() => setModalImage(null)}>
          <img src={modalImage} alt="Fullscreen Event" className="max-h-full max-w-full rounded-lg shadow-2xl" />
        </div>
      )}
    </section>
  );
}
