import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, BookOpen, Award, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Event1 from "../assets/Event1.jpg";
import Event2 from "../assets/Event2.jpg";
import Event3 from "../assets/Event3.jpg";
import profile1 from "../assets/profile1.jpg";

export default function About() {
  const [modalImage, setModalImage] = useState(null);
  const navigate = useNavigate();

  const skills = ["React", "Tailwind CSS", "JavaScript", "Photoshop", "Illustrator", "Figma", "Git & GitHub"];
  const highlights = [
    { src: Event1, caption: "Shared laughter in teamwork" },
    { src: Event2, caption: "Connected minds" },
    { src: Event3, caption: "Moments that inspire" },
  ];

  // Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const staggerContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const hoverScale = { scale: 1.05, transition: { duration: 0.2 } };

  return (
    <section className="px-6 md:px-16 py-16 space-y-12 max-w-6xl mx-auto">
      
      {/* Top Section: Profile & Info */}
      <motion.div
        className="flex flex-col md:flex-row md:space-x-10 space-y-10 md:space-y-0"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Profile Card */}
        <motion.div className="md:w-1/2 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 flex flex-col items-center space-y-8" variants={fadeInUp}>
          {/* Profile Picture */}
          <motion.div className="relative w-40 h-40 rounded-full overflow-hidden shadow-2xl ring-4 ring-purple-100 dark:ring-purple-900/50" whileHover={{ scale: 1.03 }}>
            <img src={profile1} alt="Happyness Moshi" className="w-full h-full object-cover object-[54%_30%]" />
            <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white p-2 rounded-full shadow-lg">
              <Award size={20} />
            </div>
          </motion.div>

          {/* Name & Role */}
          <motion.div className="text-center space-y-1" variants={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Happyness Moshi</h2>
            <p className="text-purple-600 dark:text-pink-400 font-semibold">Frontend Developer & Graphic Designer</p>
          </motion.div>

          {/* Contact Info */}
          <motion.div className="space-y-3 bg-gray-50 dark:bg-gray-700/30 p-4 rounded-xl w-full" variants={fadeInUp}>
            {[
              { icon: Mail, text: "happynessmoshi61@email.com" },
              { icon: Phone, text: "+255 689 895 701" },
              { icon: MapPin, text: "Dodoma, Tanzania" },
              { icon: BookOpen, text: "BSc in ICT – St John's University of Tanzania" },
              { icon: Users, text: "Experience: 2+ Years" },
            ].map((item, i) => (
              <div key={i} className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
                <item.icon className="text-purple-600 dark:text-pink-400 flex-shrink-0" size={18} />
                <span>{item.text}</span>
              </div>
            ))}
          </motion.div>

          {/* Skills */}
          <motion.div className="w-full space-y-4" variants={fadeInUp}>
            <h3 className="font-semibold text-gray-900 dark:text-white text-xl">Key Skills</h3>
            <motion.div className="flex flex-wrap gap-3" variants={staggerContainer} initial="hidden" animate="visible">
              {skills.map(skill => (
                <motion.div
                  key={skill}
                  className="px-4 py-2 bg-purple-100 dark:bg-purple-700 text-purple-700 dark:text-white rounded-full text-sm font-medium shadow-sm"
                  whileHover={hoverScale}
                  variants={fadeInUp}
                >
                  {skill}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* About & Journey */}
        <motion.div className="md:w-1/2 flex flex-col gap-6" variants={staggerContainer} initial="hidden" animate="visible">
          {["About Me", "My Journey in Tech", "Education"].map((section, idx) => (
            <motion.div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6" variants={fadeInUp}>
              {section === "About Me" && (
                <>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{section}</h2>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    I’m a passionate Frontend Developer and Graphic Designer who enjoys building interactive, user-friendly, and visually appealing digital experiences. I focus on blending creativity and technology to craft solutions that have real impact.
                  </p>
                </>
              )}
              {section === "My Journey in Tech" && (
                <>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{section}</h2>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2">
                    My passion for technology began at Ordinary Level studying IT. Today, I’m pursuing a BSc in ICT at St John’s University of Tanzania while building my skills in frontend development and design.
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2">
                    I enjoy exploring new tools, staying updated with trends, and applying them to projects that solve real-world problems.
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    Outside coding and design, I contribute to open-source projects, attend bootcamps, and network with other professionals.
                  </p>
                </>
              )}
              {section === "Education" && (
                <>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                      <BookOpen className="text-purple-600 dark:text-pink-400" size={24} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{section}</h2>
                  </div>
                  <div className="pl-4 border-l-2 border-purple-600 dark:border-pink-400 mt-4 space-y-2">
                    <div>
                      <p className="text-purple-600 dark:text-pink-400 font-semibold">2023 – 2026</p>
                      <p className="text-gray-900 dark:text-white font-medium text-lg">Bachelor of Science in Information and Communication Technology (BSc ICT)</p>
                      <p className="text-gray-700 dark:text-gray-300">St John's University of Tanzania</p>
                      <p className="text-gray-500 dark:text-gray-400 italic mt-1">Currently pursuing with passion and continuous growth</p>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Highlights */}
      <motion.div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-6" variants={staggerContainer} initial="hidden" animate="visible">
        <motion.h2 className="text-3xl font-bold text-gray-900 dark:text-white" variants={fadeInUp}>Highlights</motion.h2>
        <motion.p className="text-gray-700 dark:text-gray-300" variants={fadeInUp}>
          Memorable moments from bootcamps, tech events, and collaborations.
        </motion.p>
        <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6" variants={staggerContainer} initial="hidden" animate="visible">
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              className="relative h-40 rounded-xl overflow-hidden cursor-pointer group"
              whileHover={{ scale: 1.05 }}
              onClick={() => setModalImage(item.src)}
              variants={fadeInUp}
            >
              <img src={item.src} alt={`Event ${idx + 1}`} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute bottom-0 left-0 w-full bg-black/40 text-white text-sm font-semibold px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {item.caption}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:shadow-lg transition-all w-fit flex items-center space-x-2"
          onClick={() => navigate("/gallery")}
          variants={fadeInUp}
        >
          <span>View All Highlights</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </motion.button>
      </motion.div>

      {/* Modal */}
      {modalImage && (
        <motion.div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          onClick={() => setModalImage(null)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.img
            src={modalImage}
            alt="Fullscreen Event"
            className="max-h-full max-w-full rounded-lg shadow-2xl"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>
      )}
    </section>
  );
}
