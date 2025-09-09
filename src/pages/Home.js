import { Github, Linkedin, Instagram } from "lucide-react";
import { motion } from "framer-motion";
import Happyness from "../assets/Happyness.jpg";

export default function Hero() {
  return (
    <section className="min-h-[calc(100vh-64px)] flex flex-col md:flex-row items-center px-6 md:px-16">
      {/* Left Side - Text */}
      <div className="flex-1 text-left space-y-4 md:pr-10">
        {/* Greeting */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300"
        >
           Hi, I’m
        </motion.h2>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white"
        >
          Happyness Moshi
        </motion.h1>

        {/* Role / Title */}
        <motion.h3
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-sm sm:text-base md:text-2xl font-semibold text-purple-600 dark:text-pink-400"
        >
          Frontend Developer & Graphic Designer
        </motion.h3>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-sm sm:text-base md:text-lg text-gray-700 dark:text-gray-300 mt-1"
        >
        I craft interactive, visually appealing web experiences that blend modern frontend development with creative design.  
          Passionate about delivering intuitive interfaces and seamless digital solutions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-wrap gap-4 mt-20 p-0"
        >
          <a
            href="/projects"
            className="px-5 py-3 rounded-xl font-semibold bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:opacity-90 transition"
          >
            View Projects
          </a>
          <a
            href="/contact"
            className="px-5 py-3 rounded-xl font-semibold border border-gray-300 hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-800 transition"
          >
            Contact Me
          </a>
        </motion.div>

        {/* Social Media Icons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex space-x-4 mt-20"
        >
          <a href="https://github.com/happier33" target="_blank" rel="noreferrer">
            <Github className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-pink-400" />
          </a>
          <a href="https://www.linkedin.com/in/YourLinkedInID" target="_blank" rel="noreferrer">
            <Linkedin className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-pink-400" />
          </a>
          <a href="https://www.instagram.com/YourInstagramID" target="_blank" rel="noreferrer">
            <Instagram className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-pink-400" />
          </a>
        </motion.div>
      </div>

      {/* Right Side - Animated Image */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="flex-1 flex justify-center items-center h-full"
      >
        <img
          src={Happyness}
          alt="Happyness Moshi"
          className="w-full max-w-sm md:max-w-md lg:max-w-lg h-auto object-cover rounded-2xl shadow-2xl"
        />
      </motion.div>
    </section>
  );
}
