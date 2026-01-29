"use client"

import { motion } from "framer-motion"
import { Database, Globe, Server, GitBranch, Code, Zap, Shield, Briefcase, GraduationCap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedBackground } from "@/components/ui/animated-background"
import { FloatingIcon } from "@/components/ui/floating-icon"

const techCategories = [
  {
    title: "Frontend",
    icon: <Globe className="w-8 h-8" />,
    color: "from-[#F5734A] to-[#E85D3A]",
    description: "Creating beautiful and responsive user interfaces",
    technologies: [
      { name: "HTML5", icon: "🌐", level: 95 },
      { name: "CSS3", icon: "🎨", level: 90 },
      { name: "JavaScript", icon: "⚡", level: 95 },
      { name: "TypeScript", icon: "📘", level: 85 },
      { name: "React", icon: "⚛️", level: 90 },
      { name: "Next.js", icon: "▲", level: 85 },
      { name: "Tailwind CSS", icon: "💨", level: 90 },
      { name: "Framer Motion", icon: "🎭", level: 80 },
    ],
  },
  {
    title: "Backend",
    icon: <Server className="w-8 h-8" />,
    color: "from-[#21B5A1] to-[#1A9A89]",
    description: "Building robust and scalable server-side applications",
    technologies: [
      { name: "Node.js", icon: "🟢", level: 85 },
      { name: "Express.js", icon: "🚀", level: 80 },
      { name: "Python", icon: "🐍", level: 90 },
      { name: "Django", icon: "🎯", level: 85 },
      { name: "FastAPI", icon: "⚡", level: 75 },
      { name: "REST APIs", icon: "🔗", level: 90 },
      { name: "GraphQL", icon: "📊", level: 70 },
      { name: "WebSockets", icon: "🔌", level: 75 },
    ],
  },
  {
    title: "Database",
    icon: <Database className="w-8 h-8" />,
    color: "from-[#F5734A] to-[#21B5A1]",
    description: "Managing and optimizing data storage solutions",
    technologies: [
      { name: "PostgreSQL", icon: "🐘", level: 85 },
      { name: "MongoDB", icon: "🍃", level: 80 },
      { name: "MySQL", icon: "🐬", level: 75 },
      { name: "Redis", icon: "🔴", level: 70 },
      { name: "Supabase", icon: "⚡", level: 80 },
      { name: "Prisma", icon: "🔷", level: 75 },
      { name: "SQLite", icon: "📦", level: 85 },
      { name: "Firebase", icon: "🔥", level: 70 },
    ],
  },
  {
    title: "Tools & DevOps",
    icon: <GitBranch className="w-8 h-8" />,
    color: "from-[#21B5A1] to-[#F5734A]",
    description: "Development tools and deployment practices",
    technologies: [
      { name: "Git", icon: "📝", level: 90 },
      { name: "GitHub", icon: "🐙", level: 85 },
      { name: "Docker", icon: "🐳", level: 75 },
      { name: "AWS", icon: "☁️", level: 70 },
      { name: "Linux", icon: "🐧", level: 80 },
      { name: "VS Code", icon: "💻", level: 95 },
      { name: "Postman", icon: "📮", level: 85 },
    ],
  },
]

const additionalSkills = [
  { title: "Programming Languages", icon: <Code className="w-6 h-6" />, skills: ["JavaScript", "TypeScript", "Python", "Java", "C++", "SQL", "PHP"], color: "from-[#F5734A] to-[#E85D3A]" },
  { title: "CMS & WordPress", icon: <Globe className="w-6 h-6" />, skills: ["WordPress Development", "Custom Themes", "Plugin Development", "Headless CMS", "Strapi", "Contentful"], color: "from-[#21B5A1] to-[#1A9A89]" },
  { title: "Project Management", icon: <Briefcase className="w-6 h-6" />, skills: ["Agile Methodology", "Scrum", "Team Leadership", "Project Coordination", "Product Management"], color: "from-[#F5734A] to-[#21B5A1]" },
  { title: "Teaching & Mentoring", icon: <GraduationCap className="w-6 h-6" />, skills: ["Full-Stack Instruction", "Curriculum Development", "Code Review", "Technical Mentoring", "Workshops"], color: "from-[#21B5A1] to-[#F5734A]" },
  { title: "Performance", icon: <Zap className="w-6 h-6" />, skills: ["Code Optimization", "Caching", "CDN", "Lazy Loading", "Bundle Optimization"], color: "from-[#F5734A] to-[#E85D3A]" },
  { title: "Security", icon: <Shield className="w-6 h-6" />, skills: ["Authentication", "Authorization", "HTTPS", "Data Validation", "Security Best Practices"], color: "from-[#21B5A1] to-[#1A9A89]" },
]

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }
const itemVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }

export default function TechStack() {
  return (
    <div className="min-h-screen py-20 relative overflow-hidden">
      <AnimatedBackground variant="particles" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <motion.span className="inline-block px-4 py-2 rounded-full bg-[#21B5A1]/10 text-[#21B5A1] text-sm font-semibold mb-4" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
            TECHNOLOGIES
          </motion.span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Tech <span className="gradient-text">Stack</span></h1>
          <div className="w-24 h-1 bg-gradient-to-r from-[#F5734A] to-[#21B5A1] mx-auto mb-8 rounded-full" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Technologies and tools I use to bring ideas to life</p>
        </motion.div>

        {/* Main Tech Categories */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {techCategories.map((category, index) => (
            <motion.div key={category.title} variants={itemVariants}>
              <Card className="h-full border-border/50 bg-card/80 backdrop-blur-sm card-interactive overflow-hidden group">
                <div className={`h-2 bg-gradient-to-r ${category.color}`} />
                <CardHeader className="text-center pb-4">
                  <FloatingIcon delay={index * 0.2} intensity="subtle">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${category.color} text-white mb-4`}>{category.icon}</div>
                  </FloatingIcon>
                  <CardTitle className="text-xl mb-2 group-hover:text-[#F5734A] transition-colors">{category.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.technologies.map((tech, techIndex) => (
                      <motion.div key={tech.name} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: techIndex * 0.05 }} viewport={{ once: true }} className="group/tech">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{tech.icon}</span>
                            <span className="text-sm font-medium group-hover/tech:text-[#F5734A] transition-colors">{tech.name}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">{tech.level}%</span>
                        </div>
                        <div className="progress-bar">
                          <motion.div className="progress-bar-fill" initial={{ width: 0 }} whileInView={{ width: `${tech.level}%` }} transition={{ duration: 1, delay: techIndex * 0.1 }} viewport={{ once: true }} />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills */}
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Additional <span className="gradient-text">Skills & Expertise</span></h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalSkills.map((skill, index) => (
              <motion.div key={skill.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }}>
                <Card className="h-full border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-glow-coral transition-shadow duration-500 group">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <FloatingIcon delay={index * 0.15} intensity="subtle">
                        <div className={`p-2 rounded-xl bg-gradient-to-r ${skill.color} text-white`}>{skill.icon}</div>
                      </FloatingIcon>
                      <CardTitle className="text-lg group-hover:text-[#F5734A] transition-colors">{skill.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {skill.skills.map((item, i) => (
                        <motion.span key={item} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} viewport={{ once: true }} className="px-3 py-1.5 bg-muted text-sm rounded-full hover:bg-[#F5734A]/10 hover:text-[#F5734A] transition-colors cursor-default">
                          {item}
                        </motion.span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Learning Philosophy */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center">
          <Card className="bg-gradient-to-r from-[#F5734A]/5 via-transparent to-[#21B5A1]/5 border-border/50 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-[#F5734A]/10 to-transparent rounded-br-full" />
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-[#21B5A1]/10 to-transparent rounded-tl-full" />
            <CardContent className="p-12 relative">
              <motion.div initial={{ scale: 0.8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} className="text-5xl mb-6">🚀</motion.div>
              <h3 className="text-2xl font-bold mb-4">Always <span className="gradient-text">Learning</span> & <span className="gradient-text">Teaching</span></h3>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">Technology evolves rapidly, and so do I. I'm constantly exploring new frameworks, tools, and best practices to stay at the forefront of web development. My commitment to continuous learning ensures that I can deliver modern, efficient, and scalable solutions while sharing knowledge with the next generation of developers.</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
