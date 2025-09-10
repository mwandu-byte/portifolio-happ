import { Mail, Phone, MapPin, Users, Send } from "lucide-react";
import { SiWhatsapp, SiGithub, SiInstagram, SiLinkedin } from "react-icons/si";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import { useState } from "react";



export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null, "success", "error"



  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await emailjs.send(
        "service_vj18noh",     // 👉 weka Service ID yako
        "template_1zaxet8",    // 👉 weka Template ID yako
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        "tWh_6UyO7208DD6I-"      // 👉 weka Public Key yako
      );

      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Email send failed:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);

      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus(null), 3000);
    }
  };
  return (
    <section className="min-h-[calc(100vh-64px)] px-6 md:px-16 py-16 space-y-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center md:text-left"
      >
        <h1 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 mb-2 text-left">
          Contact Me
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-purple-600 to-pink-500 mb-6 rounded-full"></div>

        <p className="text-gray-700 dark:text-gray-300">
          Feel free to reach out for projects, collaborations, or just to say hi!
        </p>
      </motion.div>

      {/* Cards Container */}
      <div className="flex flex-col md:flex-row gap-8">
        {/* Contact Info Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 space-y-6"
        >
          {/* Contact Info */}
          <h2 className="text-xl font-semibold text-purple-600 dark:text-pink-400">
            Contact Information
          </h2>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Users className="text-purple-600 dark:text-pink-400" />
              <span>Happyness Moshi</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="text-purple-600 dark:text-pink-400" />
              <span>happynessmoshi61@email.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="text-purple-600 dark:text-pink-400" />
              <span>+255 689 890 157</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="text-purple-600 dark:text-pink-400" />
              <span>Dodoma, Tanzania</span>
            </div>
          </div>

          {/* Current Availability */}
          <div className="space-y-2">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">Current Availability:</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm">
                Full-Time: Limited
              </span>
              <span className="px-3 py-1 bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 rounded-full text-sm">
                Freelance Projects: Available
              </span>
              <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
                Open Source: Always
              </span>
            </div>
          </div>
          {/* Social Media */}
          <div className="mt-6 space-y-2">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">Follow Me:</h3>
            <div className="flex space-x-4 mt-2">
              <a
                href="https://github.com/happier33"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiGithub className="w-6 h-6 text-purple-600 dark:text-pink-400 hover:text-purple-800 dark:hover:text-pink-300 transition" />
              </a>
              <a
                href="https://linkedin.com/in/Happyness Moshi"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiLinkedin className="w-6 h-6 text-purple-600 dark:text-pink-400 hover:text-purple-800 dark:hover:text-pink-300 transition" />
              </a>
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiInstagram className="w-6 h-6 text-purple-600 dark:text-pink-400 hover:text-purple-800 dark:hover:text-pink-300 transition" />
              </a>
              <a
                href="https://wa.me/255689890157"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiWhatsapp className="w-6 h-6 text-purple-600 dark:text-pink-400 hover:text-purple-800 dark:hover:text-pink-300 transition" />
              </a>
            </div>
          </div>

        </motion.div>

        {/* Contact Form Card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 space-y-4"
        >
          <h2 className="text-xl font-semibold text-purple-600 dark:text-pink-400 mb-4">
            Send Message
          </h2>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              placeholder="Your Name"
              className="p-3 rounded-md border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-pink-400"
            />
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              placeholder="Your Email"
              className="p-3 rounded-md border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-pink-400"
            />
            <input
              type="text"
              id="subject"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              required
              placeholder="Subject"
              className="p-3 rounded-md border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-pink-400"
            />
            <textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              placeholder="Message"

              rows={4}
              className="p-3 rounded-md border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-pink-400"
            ></textarea>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
              {isSubmitting ? (
                <>
                  <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-6 w-6"></div>
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Send Message
                </>
              )}
            </button>
            {submitStatus === "success" && (
              <p className="text-green-600 mt-2">Message sent successfully!</p>
            )}
          </form>
        </motion.div>
      </div>

      {/* Google Map Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full h-64 md:h-96 rounded-xl overflow-hidden shadow-lg"
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d3966.4963382520946!2d35.72890697402474!3d-6.198057160717649!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2stz!4v1757338497898!5m2!1sen!2stz"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="map"

        ></iframe>
      </motion.div>
    </section>
  );
}
