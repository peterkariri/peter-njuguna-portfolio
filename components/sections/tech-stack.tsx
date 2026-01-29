"use client"

import { motion } from "framer-motion"
import { Database, Globe, Server, GitBranch } from "lucide-react"

const techCategories = [
  {
    title: "Frontend",
    icon: <Globe className="w-8 h-8" />,
    color: "from-blue-500 to-cyan-500",
    technologies: [
      { name: "HTML5", icon: "🌐" },
      { name: "CSS3", icon: "🎨" },
      { name: "JavaScript", icon: "⚡" },
      { name: "TypeScript", icon: "📘" },
      { name: "React", icon: "⚛️" },
      { name: "Next.js", icon: "▲" },
      { name: "Tailwind CSS", icon: "💨" },
      { name: "Framer Motion", icon: "🎭" },
    ],
  },
  {
    title: "Backend",
    icon: <Server className="w-8 h-8" />,
    color: "from-green-500 to-emerald-500",
    technologies: [
      { name: "Node.js", icon: "🟢" },
      { name: "Express.js", icon: "🚀" },
      { name: "Python", icon: "🐍" },
      { name: "Django", icon: "🎯" },
      { name: "FastAPI", icon: "⚡" },
      { name: "REST APIs", icon: "🔗" },
      { name: "GraphQL", icon: "📊" },
      { name: "WebSockets", icon: "🔌" },
    ],
  },
  {
    title: "Database",
    icon: <Database className="w-8 h-8" />,
    color: "from-purple-500 to-pink-500",
    technologies: [
      { name: "PostgreSQL", icon: "🐘" },
      { name: "MongoDB", icon: "🍃" },
      { name: "MySQL", icon: "🐬" },
      { name: "Redis", icon: "🔴" },
      { name: "Supabase", icon: "⚡" },
      { name: "Prisma", icon: "🔷" },
      { name: "SQLite", icon: "📦" },
      { name: "Firebase", icon: "🔥" },
    ],
  },
  {
    title: "Tools & DevOps",
    icon: <GitBranch className="w-8 h-8" />,
    color: "from-orange-500 to-red-500",
    technologies: [
      { name: "Git", icon: "📝" },
      { name: "GitHub", icon: "🐙" },
      { name: "Docker", icon: "🐳" },
      { name: "Vercel", icon: "▲" },
      { name: "AWS", icon: "☁️" },
      { name: "Linux", icon: "🐧" },
      { name: "VS Code", icon: "💻" },
      { name: "Postman", icon: "📮" },
    ],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

const techItemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3 },
  },
}

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Tech Stack</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8" />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {techCategories.map((category, index) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${category.color} text-white mb-4`}>
                {category.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{category.title}</h3>
              <div className="grid grid-cols-2 gap-3">
                {category.technologies.map((tech, techIndex) => (
                  <motion.div
                    key={tech.name}
                    variants={techItemVariants}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 p-2 bg-white dark:bg-gray-600 rounded-lg hover:shadow-md transition-all duration-200 cursor-pointer group"
                  >
                    <span className="text-lg group-hover:scale-110 transition-transform">{tech.icon}</span>
                    <span className="text-sm font-medium truncate">{tech.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-4">Always Learning</h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Technology evolves rapidly, and so do I. I'm constantly exploring new frameworks, tools, and best
              practices to stay at the forefront of web development.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
