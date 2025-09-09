import { FaJs, FaHtml5, FaJava, FaNodeJs, FaPhp, FaDatabase, FaReact, FaPython, FaCss3Alt, FaGitAlt, FaFigma } from "react-icons/fa";
import { SiCplusplus, SiAdobephotoshop, SiAdobeillustrator, SiAdobepremierepro, SiAdobeaftereffects, SiLaravel, SiTailwindcss, SiDjango, SiJira, SiTrello, SiMysql, SiSeo, SiContentful } from "react-icons/si";
import { MdDesignServices, MdOutlineSpeakerNotes, MdOutlineAccessTime, MdOutlineGroupWork, MdOutlineManageAccounts, MdOutlineEmail } from "react-icons/md";
import { BsFillPeopleFill } from "react-icons/bs";
import { IoIosAnalytics } from "react-icons/io";
import { TbBrandReactNative } from "react-icons/tb";
import { motion } from "framer-motion";

const skills = [
    // Frontend Development
    {
        name: "JavaScript",
        description: "Experienced in ES6+, React, and Node.js.",
        category: "Frontend Development",
        icon: <FaJs className="text-yellow-400" />,
        experience: 90,
        level: "Expert"
    },
    {
        name: "React",
        description: "Experienced in building dynamic user interfaces with React.",
        category: "Frontend Development",
        icon: <FaReact className="text-blue-400" />,
        experience: 85,
        level: "Expert"
    },
    {
        name: "HTML",
        description: "Proficient in semantic HTML5 and accessibility best practices.",
        category: "Frontend Development",
        icon: <FaHtml5 className="text-orange-500" />,
        experience: 95,
        level: "Expert"
    },
    {
        name: "CSS",
        description: "Skilled in responsive design, Flexbox, and Grid.",
        category: "Frontend Development",
        icon: <FaCss3Alt className="text-blue-500" />,
        experience: 90,
        level: "Expert"
    },
    {
        name: "Tailwind CSS",
        description: "Skilled in creating responsive designs with Tailwind CSS.",
        category: "Frontend Development",
        icon: <SiTailwindcss className="text-cyan-400" />,
        experience: 80,
        level: "Advanced"
    },
    {
        name: "Figma",
        description: "Proficient in designing user interfaces and prototypes using Figma.",
        category: "Frontend Development",
        icon: <FaFigma className="text-pink-500" />,
        experience: 75,
        level: "Advanced"
    },

    // Backend Development
    {
        name: "Node.js",
        description: "Experienced in building scalable backend services.",
        category: "Backend Development",
        icon: <FaNodeJs className="text-green-600" />,
        experience: 80,
        level: "Advanced"
    },
    {
        name: "PHP",
        description: "Experienced in server-side scripting and web development.",
        category: "Backend Development",
        icon: <FaPhp className="text-indigo-700" />,
        experience: 75,
        level: "Advanced"
    },
    {
        name: "Laravel",
        description: "Experienced in building web applications using Laravel framework.",
        category: "Backend Development",
        icon: <SiLaravel className="text-red-500" />,
        experience: 70,
        level: "Advanced"
    },
    {
        name: "Java",
        description: "Skilled in building robust applications with Java and Spring Boot.",
        category: "Backend Development",
        icon: <FaJava className="text-red-700" />,
        experience: 70,
        level: "Advanced"
    },
    {
        name: "Python",
        description: "Proficient in data analysis and web development with Django.",
        category: "Backend Development",
        icon: <FaPython className="text-yellow-500" />,
        experience: 80,
        level: "Advanced"
    },
    {
        name: "C++",
        description: "Strong understanding of algorithms and data structures.",
        category: "Backend Development",
        icon: <SiCplusplus className="text-blue-700" />,
        experience: 60,
        level: "Intermediate"
    },
    {
        name: "MySQL",
        description: "Proficient in database design, queries, and optimization.",
        category: "Backend Development",
        icon: <SiMysql className="text-blue-400" />,
        experience: 80,
        level: "Advanced"
    },

    // Graphics && Design
    {
        name: "Adobe Photoshop",
        description: "Skilled in photo editing and graphic design using Adobe Photoshop.",
        category: "Graphics && Design",
        icon: <SiAdobephotoshop className="text-blue-800" />,
        experience: 85,
        level: "Expert"
    },
    {
        name: "Adobe Illustrator",
        description: "Proficient in vector graphics and illustration with Adobe Illustrator.",
        category: "Graphics && Design",
        icon: <SiAdobeillustrator className="text-orange-600" />,
        experience: 80,
        level: "Advanced"
    },
    {
        name: "Adobe Premiere Pro",
        description: "Skilled in video editing and motion graphics using Adobe Premiere Pro.",
        category: "Graphics && Design",
        icon: <SiAdobepremierepro className="text-purple-700" />,
        experience: 70,
        level: "Intermediate"
    },
    {
        name: "Adobe After Effects",
        description: "Skilled in motion graphics and video editing using Adobe After Effects.",
        category: "Graphics && Design",
        icon: <SiAdobeaftereffects className="text-indigo-700" />,
        experience: 65,
        level: "Intermediate"
    },
    {
        name: "Graphic Design",
        description: "Adept with Adobe Photoshop and Illustrator.",
        category: "Graphics && Design",
        icon: <MdDesignServices className="text-pink-400" />,
        experience: 80,
        level: "Advanced"
    },

    // Soft Skills
    {
        name: "Communication",
        description: "Strong verbal and written communication skills.",
        category: "Soft Skills",
        icon: <MdOutlineSpeakerNotes className="text-blue-400" />,
        experience: 90,
        level: "Expert"
    },
    {
        name: "Problem-Solving",
        description: "Able to analyze issues and develop effective solutions.",
        category: "Soft Skills",
        icon: <IoIosAnalytics className="text-green-500" />,
        experience: 85,
        level: "Expert"
    },
    {
        name: "Team Collaboration",
        description: "Experience working in agile teams and cross-functional environments.",
        category: "Soft Skills",
        icon: <BsFillPeopleFill className="text-purple-500" />,
        experience: 85,
        level: "Expert"
    },
    {
        name: "Project Management",
        description: "Familiar with tools like Trello and Jira for task management.",
        category: "Soft Skills",
        icon: <MdOutlineManageAccounts className="text-yellow-600" />,
        experience: 70,
        level: "Intermediate"
    },
    {
        name: "Public Speaking",
        description: "Comfortable presenting ideas to groups and leading discussions.",
        category: "Soft Skills",
        icon: <MdOutlineSpeakerNotes className="text-red-400" />,
        experience: 75,
        level: "Advanced"
    },
    {
        name: "Time Management",
        description: "Efficient in prioritizing tasks and meeting deadlines.",
        category: "Soft Skills",
        icon: <MdOutlineAccessTime className="text-green-700" />,
        experience: 80,
        level: "Advanced"
    },

    // Other Skills
    {
        name: "Version Control",
        description: "Experienced with Git and GitHub for collaboration.",
        category: "Other Skills",
        icon: <FaGitAlt className="text-orange-600" />,
        experience: 85,
        level: "Expert"
    },
    {
        name: "Content Creation",
        description: "Skilled in creating engaging content for various platforms.",
        category: "Other Skills",
        icon: <SiContentful className="text-blue-400" />,
        experience: 70,
        level: "Intermediate"
    },
    {
        name: "Digital Marketing",
        description: "Understanding of social media marketing and email campaigns.",
        category: "Other Skills",
        icon: <MdOutlineEmail className="text-pink-400" />,
        experience: 65,
        level: "Intermediate"
    },
];

const categories = [
    "Frontend Development",
    "Backend Development",
    "Graphics && Design",
    "Soft Skills",
    "Other Skills"
];
export default function Skills() {
    return (
        <section className="px-4 py-8 my-11 max-w-7xl mx-auto">
            <motion.h1
                className="text-3xl font-bold mb-4 text-purple-600 dark:text-pink-400 text-left"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                Skills &amp; Expertise
            </motion.h1>
            <motion.p
                className="text-m text-gray-700 dark:text-gray-300 mb-8 text-left max-w-2xl"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
            >
                Explore my diverse skill set in technology, design, and collaboration. Below you'll find the tools, languages, and soft skills I use to build modern web applications, create engaging designs, and work effectively in teams.
            </motion.p>
            {categories.map((cat) => (
                <div key={cat} className="mb-10">
                    <h2 className="text-2xl font-semibold mb-4 text-gray-700 dark:text-gray-200">{cat}</h2>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {skills.filter(skill => skill.category === cat).map(skill => (
                            <motion.article
                                key={skill.name}
                                className="rounded-2xl border p-5 bg-white border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700 flex flex-col"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                            >
                                <div className="flex items-center mb-3">
                                    <span className="text-3xl mr-3">{skill.icon}</span>
                                    <h3 className="text-xl font-semibold text-purple-600 dark:text-pink-400">{skill.name}</h3>
                                </div>
                                <p className="text-sm opacity-85 mb-4 text-gray-700 dark:text-gray-200">{skill.description}</p>
                                <div className="flex items-center mb-2">
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mr-2">
                                        <div
                                            className="bg-gradient-to-r from-purple-400 to-pink-400 h-2.5 rounded-full"
                                            style={{ width: `${skill.experience}%` }}
                                        ></div>
                                    </div>
                                    <span className="text-xs font-medium text-gray-700 dark:text-gray-200">{skill.experience}%</span>
                                </div>
                                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">{skill.level}</span>
                            </motion.article>
                        ))}
                    </div>
                </div>
            ))}
        </section>
    );
}