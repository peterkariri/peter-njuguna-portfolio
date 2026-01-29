"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown, Github, Linkedin, Mail, ArrowRight, Heart, Users, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedBackground, FloatingShape } from "@/components/ui/animated-background"
import { StickyCTA } from "@/components/ui/sticky-cta"
import Link from "next/link"
import { useRef } from "react"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const services = [
  {
    icon: "🎨",
    title: "Frontend Development",
    description: "Creating responsive and interactive user interfaces with React, Next.js, and modern CSS frameworks",
    gradient: "from-[#F5734A] to-[#E85D3A]",
  },
  {
    icon: "⚙️",
    title: "Backend Development",
    description: "Building robust APIs and server-side applications with Node.js, Python, and various databases",
    gradient: "from-[#21B5A1] to-[#1A9A89]",
  },
  {
    icon: "🚀",
    title: "Full-Stack Solutions",
    description: "End-to-end web application development from concept to deployment with modern DevOps practices",
    gradient: "from-[#F5734A] to-[#21B5A1]",
  },
  {
    icon: "📝",
    title: "CMS & WordPress",
    description: "Custom CMS development and WordPress solutions for content management and business websites",
    gradient: "from-[#21B5A1] to-[#F5734A]",
  },
  {
    icon: "📊",
    title: "Project Management",
    description: "Project coordination and management ensuring timely delivery and quality results for development teams",
    gradient: "from-[#F5734A] to-[#E85D3A]",
  },
  {
    icon: "🎓",
    title: "Full-Stack Instructor",
    description: "Teaching and mentoring aspiring developers in modern web development technologies and best practices",
    gradient: "from-[#21B5A1] to-[#1A9A89]",
  },
]

const stats = [
  { value: "3+", label: "Years Experience", icon: <Award className="w-5 h-5" /> },
  { value: "50+", label: "Projects Completed", icon: <Heart className="w-5 h-5" /> },
  { value: "100+", label: "Students Mentored", icon: <Users className="w-5 h-5" /> },
]

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 50])

  return (
    <div className="min-h-screen">
      {/* Sticky CTA */}
      <StickyCTA />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        {/* Animated Background */}
        <AnimatedBackground variant="hero" />

        {/* Floating Shapes */}
        <FloatingShape className="top-20 right-[10%]" size="lg" color="coral" delay={0} />
        <FloatingShape className="bottom-40 left-[5%]" size="md" color="teal" delay={2} />
        <FloatingShape className="top-1/3 left-[15%]" size="sm" color="mixed" delay={4} />

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="container mx-auto px-4 relative z-10"
        >
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="text-center"
          >
            {/* Profile Image */}
            <motion.div variants={fadeInUp} className="mb-8">
              <div className="w-36 h-36 mx-auto relative">
                {/* Animated ring */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F5734A] to-[#21B5A1] p-1"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <div className="w-full h-full rounded-full bg-background" />
                </motion.div>

                {/* Profile image */}
                <div className="absolute inset-1 rounded-full overflow-hidden">
                  <img
                    src="https://media.licdn.com/dms/image/v2/D4D03AQHGLT27h98ycA/profile-displayphoto-scale_400_400/B4DZkY.4ztGkAk-/0/1757060772269?e=1771459200&v=beta&t=jqN4pbGPgurV9LpVV41Ii1KoozPzvgtulGUIAb5lTMI"
                    alt="Peter Njuguna"
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </motion.div>

            {/* Badge */}
            <motion.div variants={fadeInUp}>
              <span className="inline-block px-4 py-2 rounded-full bg-[#F5734A]/10 text-[#F5734A] text-sm font-semibold mb-4">
                FULL-STACK DEVELOPER
              </span>
            </motion.div>

            {/* Hero Heading */}
            <motion.h1
              variants={fadeInUp}
              className="hero-heading mb-6"
            >
              Hi, I'm <span className="gradient-text">Peter Njuguna</span> 👋
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeInUp}
              className="hero-subheading text-muted-foreground mb-8 max-w-3xl mx-auto"
            >
              An innovative developer crafting modern web experiences with
              <span className="text-[#F5734A] font-semibold"> passion</span> and
              <span className="text-[#21B5A1] font-semibold"> dedication</span>
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap justify-center gap-8 mb-10"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center px-6 py-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ y: -5, boxShadow: "0 15px 40px rgba(245, 115, 74, 0.15)" }}
                >
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <span className="text-[#F5734A]">{stat.icon}</span>
                    <span className="text-3xl font-bold gradient-text">{stat.value}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 justify-center mb-12">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="btn-primary px-8 py-6 text-lg rounded-full" asChild>
                  <Link href="/projects" className="flex items-center gap-2">
                    <span>View My Work</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="btn-secondary px-8 py-6 text-lg rounded-full" asChild>
                  <Link href="/contact" className="flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    <span>Get In Touch</span>
                  </Link>
                </Button>
              </motion.div>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={fadeInUp} className="flex justify-center gap-4">
              {[
                { icon: Github, href: "https://github.com/peterkariri", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/peter-njuguna-04990b240/", label: "LinkedIn" },
                { icon: Mail, href: "mailto:[EMAIL_ADDRESS]", label: "Email" },
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="p-4 rounded-2xl glass hover-lift hover-glow"
                  whileHover={{ y: -5 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <social.icon className="w-6 h-6" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Link href="#services" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-[#F5734A] transition-colors">
            <span className="text-sm font-medium tracking-wider uppercase">Scroll</span>
            <ArrowDown className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 relative overflow-hidden">
        <AnimatedBackground variant="subtle" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.span
              className="inline-block px-4 py-2 rounded-full bg-[#21B5A1]/10 text-[#21B5A1] text-sm font-semibold mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              WHAT I DO
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Services & <span className="gradient-text">Expertise</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#F5734A] to-[#21B5A1] mx-auto mb-8 rounded-full" />
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              I create full-stack web applications with modern technologies and best practices
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="h-full p-8 rounded-2xl bg-card border border-border/50 card-interactive">
                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <span className="text-3xl">{service.icon}</span>
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3 group-hover:text-[#F5734A] transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" size="lg" className="rounded-full px-8 hover:border-[#F5734A] hover:text-[#F5734A]" asChild>
                <Link href="/about" className="flex items-center gap-2">
                  Learn More About Me
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
