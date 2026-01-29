"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Download, Code, Database, Globe, Award, Calendar, MapPin, Briefcase, GraduationCap, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedBackground } from "@/components/ui/animated-background"
import { useRef } from "react"

const skills = [
  {
    category: "Frontend",
    icon: <Globe className="w-6 h-6" />,
    color: "from-[#F5734A] to-[#E85D3A]",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript", "HTML5", "CSS3"],
  },
  {
    category: "Backend",
    icon: <Code className="w-6 h-6" />,
    color: "from-[#21B5A1] to-[#1A9A89]",
    items: ["Node.js", "Python", "Django", "Express.js", "FastAPI", "REST APIs", "GraphQL"],
  },
  {
    category: "Database",
    icon: <Database className="w-6 h-6" />,
    color: "from-[#F5734A] to-[#21B5A1]",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Supabase", "Prisma", "SQLite"],
  },
]

const experience = [
  {
    title: "Project Manager & Developer",
    company: "Eldohub",
    period: "2024 - Present",
    description: "Led development teams and managed project lifecycles while building responsive web applications.",
    icon: <Briefcase className="w-5 h-5" />,
  },
  {
    title: "Full-Stack Developer & Instructor",
    company: "Eldohub",
    period: "2022 - Present",
    description: "Developing custom web applications and teaching full-stack development to aspiring developers.",
    icon: <Code className="w-5 h-5" />,
  },
  {
    title: "Events and Programs Coordinator",
    company: "Eldohub",
    period: "2024 - Present",
    description: "Coordinating tech events and educational programs while managing project timelines and deliverables.",
    icon: <Calendar className="w-5 h-5" />,
  },
  {
    title: "Professional Mentor",
    company: "Education for All Children (EFAC)",
    period: "2020 - Present",
    description: "Mentor young innovators in academics and career paths, helping high school scholars shape their lives and communities.",
    icon: <GraduationCap className="w-5 h-5" />,
  },
]

const education = [
  {
    degree: "Bachelor of Computer Science",
    school: "University of Eldoret",
    period: "2018 - 2022",
    description: "Focused on software engineering, web development technologies, and project management.",
  },
  {
    degree: "Software Engineering",
    school: "Coursera & Udemy",
    period: "2020 - 2023",
    description: "Focused on perfecting software engineering principles and web development technologies.",
  },
]

// Function to generate CV content for download
const generateCVContent = () => {
  let content = `
╔══════════════════════════════════════════════════════════════════════════════╗
║                              CURRICULUM VITAE                                 ║
╚══════════════════════════════════════════════════════════════════════════════╝

================================================================================
                               PERSONAL INFORMATION
================================================================================

Name:       Peter Njuguna
Title:      Full-Stack Developer & Instructor
Location:   Eldoret, Kenya
Email:      peternjugunaw25@gmail.com
Phone:      +254 715 230 825

================================================================================
                               PROFESSIONAL SUMMARY
================================================================================

Innovative Full-Stack Developer with 3+ years of experience in creating modern web applications. 
Specializing in React, Next.js, Node.js, and Python. Passionate about teaching and mentoring aspiring developers.
Experienced in project management and product coordination, helping teams deliver quality solutions on time.

================================================================================
                               TECHNICAL SKILLS
================================================================================

FRONTEND: React • Next.js • TypeScript • Tailwind CSS • JavaScript • HTML5 • CSS3

BACKEND: Node.js • Python • Django • Express.js • FastAPI • REST APIs • GraphQL

DATABASES: PostgreSQL • MongoDB • MySQL • Redis • Supabase • Prisma • SQLite

TOOLS & DEVOPS: Git • GitHub • Docker • AWS • Linux • VS Code • Postman

================================================================================
                            PROFESSIONAL EXPERIENCE
================================================================================

Project Manager & Developer
Eldohub | 2024 - Present
Led development teams and managed project lifecycles while building responsive web applications.

Full-Stack Developer & Instructor
Eldohub | 2022 - Present
Developing custom web applications and teaching full-stack development to aspiring developers.

Events and Programs Coordinator
Eldohub | 2024 - Present
Coordinating tech events and educational programs while managing project timelines and deliverables.

Professional Mentor
Education for All Children (EFAC) | 2020 - Present
Mentor young innovators in academics and career paths, helping high school scholars shape their lives and communities.

================================================================================
                                  EDUCATION
================================================================================

Bachelor of Computer Science
University of Eldoret | 2018 - 2022
Focused on software engineering, web development technologies, and project management.

Software Engineering
Coursera & Udemy | 2020 - 2023
Focused on perfecting software engineering principles and web development technologies.

================================================================================
                                 REFERENCES
================================================================================

Available upon request.

================================================================================
                            Generated: ${new Date().toLocaleDateString()}
================================================================================
`
  return content
}

const downloadCV = () => {
  const content = generateCVContent()
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" })
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = "Peter_Njuguna_CV.txt"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.URL.revokeObjectURL(url)
}

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] })
  const imageY = useTransform(scrollYProgress, [0, 1], [50, -50])
  const imageRotate = useTransform(scrollYProgress, [0, 1], [5, -5])

  return (
    <div ref={containerRef} className="min-h-screen py-20 relative overflow-hidden">
      <AnimatedBackground variant="subtle" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <motion.span className="inline-block px-4 py-2 rounded-full bg-[#F5734A]/10 text-[#F5734A] text-sm font-semibold mb-4" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
            ABOUT ME
          </motion.span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Get To Know <span className="gradient-text">Me Better</span></h1>
          <div className="w-24 h-1 bg-gradient-to-r from-[#F5734A] to-[#21B5A1] mx-auto mb-8 rounded-full" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">My journey, skills, and passion for creating exceptional web experiences</p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column - Personal Info */}
          <motion.div initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="lg:col-span-1">
            {/* Profile Card */}
            <Card className="mb-8 overflow-hidden border-border/50 hover:shadow-glow-coral transition-shadow duration-500">
              <CardHeader className="relative pb-0">
                <motion.div style={{ y: imageY, rotate: imageRotate }} className="w-36 h-36 mx-auto mb-4 relative">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F5734A] to-[#21B5A1] p-1 animate-spin-slow">
                    <div className="w-full h-full rounded-full bg-card" />
                  </div>
                  <div className="absolute inset-1 rounded-full overflow-hidden">
                    <img src="https://media.licdn.com/dms/image/v2/D4D03AQHGLT27h98ycA/profile-displayphoto-scale_400_400/B4DZkY.4ztGkAk-/0/1757060772269?e=1771459200&v=beta&t=jqN4pbGPgurV9LpVV41Ii1KoozPzvgtulGUIAb5lTMI" alt="Peter Njuguna" className="w-full h-full object-cover" />
                  </div>
                </motion.div>
                <CardTitle className="text-center text-2xl">Peter Njuguna</CardTitle>
                <p className="text-center text-muted-foreground">Full-Stack Developer & Instructor</p>
              </CardHeader>

              <CardContent className="space-y-4 pt-6">
                {[
                  { icon: <MapPin className="w-5 h-5 text-[#F5734A]" />, text: "Eldoret, Kenya" },
                  { icon: <Calendar className="w-5 h-5 text-[#21B5A1]" />, text: "3+ Years Experience" },
                  { icon: <Award className="w-5 h-5 text-[#F5734A]" />, text: "50+ Projects Completed" },
                ].map((item, index) => (
                  <motion.div key={index} className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + index * 0.1 }}>
                    {item.icon}
                    <span>{item.text}</span>
                  </motion.div>
                ))}

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button onClick={downloadCV} className="w-full btn-primary rounded-xl py-6">
                    <Download className="w-4 h-4 mr-2" />Download CV
                  </Button>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button variant="outline" onClick={downloadCV} className="w-full rounded-xl py-6 border-[#21B5A1]/50 hover:border-[#21B5A1] hover:text-[#21B5A1]">
                    <FileText className="w-4 h-4 mr-2" />View Resume
                  </Button>
                </motion.div>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card className="border-border/50">
              <CardHeader><CardTitle className="flex items-center gap-2"><span className="gradient-text">Technical Skills</span></CardTitle></CardHeader>
              <CardContent className="space-y-6">
                {skills.map((skill, index) => (
                  <motion.div key={skill.category} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}>
                    <div className="flex items-center gap-2 mb-3">
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${skill.color} text-white`}>{skill.icon}</div>
                      <h3 className="font-semibold">{skill.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skill.items.map((item, i) => (
                        <motion.span key={item} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 + i * 0.05 }} className="px-3 py-1 bg-muted text-sm rounded-full hover:bg-[#F5734A]/10 hover:text-[#F5734A] transition-colors cursor-default">
                          {item}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Right Column - Experience & Education */}
          <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="lg:col-span-2 space-y-8">
            {/* Bio */}
            <Card className="border-border/50 overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#F5734A]/10 to-transparent rounded-bl-full" />
              <CardHeader><CardTitle className="gradient-text">My Story</CardTitle></CardHeader>
              <CardContent className="space-y-4 relative">
                <p className="text-muted-foreground leading-relaxed">I'm an innovative full-stack developer based in Eldoret, Kenya, with over 3 years of experience in creating modern web applications. My journey in tech started during my computer science studies, where I discovered my love for building digital solutions that make a difference.</p>
                <p className="text-muted-foreground leading-relaxed">I specialize in JavaScript/TypeScript ecosystems, particularly <span className="text-[#F5734A] font-medium">React and Next.js</span> for frontend development, and <span className="text-[#21B5A1] font-medium">Node.js and Python</span> for backend services. I'm also experienced with CMS development, WordPress customization, and various databases.</p>
                <p className="text-muted-foreground leading-relaxed">Beyond development, I'm passionate about teaching and mentoring aspiring developers. I also have experience in project management and product coordination, helping teams deliver quality solutions on time.</p>
              </CardContent>
            </Card>

            {/* Experience */}
            <Card className="border-border/50">
              <CardHeader><CardTitle className="flex items-center gap-2"><Briefcase className="w-5 h-5 text-[#F5734A]" /><span>Professional Experience</span></CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-6 relative">
                  <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#F5734A] via-[#21B5A1] to-[#F5734A]" />
                  {experience.map((exp, index) => (
                    <motion.div key={index} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }} className="pl-10 relative group">
                      <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-card border-2 border-[#F5734A] flex items-center justify-center group-hover:bg-[#F5734A] group-hover:text-white transition-colors">{exp.icon}</div>
                      <div className="p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors card-interactive">
                        <h3 className="text-lg font-semibold group-hover:text-[#F5734A] transition-colors">{exp.title}</h3>
                        <p className="text-[#21B5A1] font-medium">{exp.company}</p>
                        <p className="text-sm text-muted-foreground mb-2">{exp.period}</p>
                        <p className="text-muted-foreground">{exp.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Education */}
            <Card className="border-border/50">
              <CardHeader><CardTitle className="flex items-center gap-2"><GraduationCap className="w-5 h-5 text-[#21B5A1]" /><span>Education</span></CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-6 relative">
                  <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#21B5A1] to-[#F5734A]" />
                  {education.map((edu, index) => (
                    <motion.div key={index} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }} className="pl-10 relative group">
                      <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-card border-2 border-[#21B5A1] flex items-center justify-center group-hover:bg-[#21B5A1] transition-colors">
                        <GraduationCap className="w-3 h-3" />
                      </div>
                      <div className="p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors card-interactive">
                        <h3 className="text-lg font-semibold group-hover:text-[#21B5A1] transition-colors">{edu.degree}</h3>
                        <p className="text-[#F5734A] font-medium">{edu.school}</p>
                        <p className="text-sm text-muted-foreground mb-2">{edu.period}</p>
                        <p className="text-muted-foreground">{edu.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
