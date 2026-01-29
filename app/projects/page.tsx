"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Github, ExternalLink, Star, GitFork, Search, Filter, ArrowRight, Globe, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { AnimatedBackground } from "@/components/ui/animated-background"
import Link from "next/link"

interface Repository {
  id: number
  name: string
  description: string
  html_url: string
  homepage: string
  language: string
  stargazers_count: number
  forks_count: number
  topics: string[]
  updated_at: string
}

// Featured website projects with images
const featuredProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-featured online shopping platform with cart, payments, and admin dashboard built with Next.js and Stripe integration.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    technologies: ["Next.js", "TypeScript", "Stripe", "MongoDB"],
    liveUrl: "/",
    githubUrl: "https://github.com/peterkariri",
    category: "Web App",
  },
  {
    id: 2,
    title: "Real Estate Listings",
    description: "Modern property listing website with search filters, map integration, and virtual tour features for property buyers.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    technologies: ["React", "Node.js", "PostgreSQL", "Mapbox"],
    liveUrl: "/",
    githubUrl: "https://github.com/peterkariri",
    category: "Web App",
  },
  {
    id: 3,
    title: "Learning Management System",
    description: "Educational platform for online courses with video streaming, progress tracking, and certificate generation.",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80",
    technologies: ["Next.js", "Prisma", "AWS S3", "Tailwind"],
    liveUrl: "/",
    githubUrl: "https://github.com/peterkariri",
    category: "Web App",
  },
  {
    id: 4,
    title: "Restaurant Ordering System",
    description: "Complete restaurant management with online ordering, table reservations, and kitchen display system.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    technologies: ["React", "Firebase", "Tailwind", "PWA"],
    liveUrl: "/",
    githubUrl: "https://github.com/peterkariri",
    category: "Web App",
  },
  {
    id: 5,
    title: "Task Management Dashboard",
    description: "Collaborative project management tool with Kanban boards, team chat, and time tracking features.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80",
    technologies: ["Next.js", "Socket.io", "Redis", "PostgreSQL"],
    liveUrl: "/",
    githubUrl: "https://github.com/peterkariri",
    category: "Web App",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

export default function Projects() {
  const [repositories, setRepositories] = useState<Repository[]>([])
  const [filteredRepos, setFilteredRepos] = useState<Repository[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLanguage, setSelectedLanguage] = useState("All")
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState<"featured" | "github">("featured")

  useEffect(() => {
    const fetchRepositories = async () => {
      try {
        const response = await fetch("/api/github-repos")
        const data = await response.json()
        setRepositories(data)
        setFilteredRepos(data)
      } catch (error) {
        console.error("Error fetching repositories:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchRepositories()
  }, [])

  useEffect(() => {
    let filtered = repositories
    if (searchTerm) {
      filtered = filtered.filter(
        (repo) =>
          repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          repo.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          repo.topics.some((topic) => topic.toLowerCase().includes(searchTerm.toLowerCase())),
      )
    }
    if (selectedLanguage !== "All") {
      filtered = filtered.filter((repo) => repo.language === selectedLanguage)
    }
    setFilteredRepos(filtered)
  }, [searchTerm, selectedLanguage, repositories])

  const languages = ["All", ...Array.from(new Set(repositories.map((repo) => repo.language).filter(Boolean)))]

  const getLanguageColor = (language: string) => {
    const colors: { [key: string]: string } = {
      JavaScript: "from-yellow-400 to-yellow-600",
      TypeScript: "from-blue-400 to-blue-600",
      Python: "from-green-400 to-emerald-600",
      Java: "from-orange-400 to-red-500",
      "C++": "from-purple-400 to-purple-600",
      HTML: "from-orange-500 to-red-500",
      CSS: "from-blue-400 to-blue-600",
    }
    return colors[language] || "from-gray-400 to-gray-600"
  }

  return (
    <div className="min-h-screen py-20 relative overflow-hidden">
      <AnimatedBackground variant="subtle" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            className="inline-block px-4 py-2 rounded-full bg-[#F5734A]/10 text-[#F5734A] text-sm font-semibold mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            PORTFOLIO
          </motion.span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            My <span className="gradient-text">Projects</span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-[#F5734A] to-[#21B5A1] mx-auto mb-8 rounded-full" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A collection of projects that showcase my skills and passion for development
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex p-1 rounded-full bg-muted/50 backdrop-blur-sm">
            <motion.button
              onClick={() => setActiveTab("featured")}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeTab === "featured"
                  ? "bg-gradient-to-r from-[#F5734A] to-[#E85D3A] text-white shadow-glow-coral"
                  : "text-muted-foreground hover:text-foreground"
                }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Globe className="w-4 h-4 inline-block mr-2" />
              Featured Websites
            </motion.button>
            <motion.button
              onClick={() => setActiveTab("github")}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeTab === "github"
                  ? "bg-gradient-to-r from-[#21B5A1] to-[#1A9A89] text-white shadow-glow-teal"
                  : "text-muted-foreground hover:text-foreground"
                }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="w-4 h-4 inline-block mr-2" />
              GitHub Repos
            </motion.button>
          </div>
        </motion.div>

        {/* Featured Projects */}
        <AnimatePresence mode="wait">
          {activeTab === "featured" && (
            <motion.div
              key="featured"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {featuredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    variants={itemVariants}
                    onHoverStart={() => setHoveredId(project.id)}
                    onHoverEnd={() => setHoveredId(null)}
                    className="group"
                  >
                    <Card className="h-full border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden card-interactive">
                      {/* Project Image */}
                      <div className="project-image-container relative">
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                        {/* Overlay on hover */}
                        <motion.div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="flex gap-3">
                            <Link href={project.liveUrl}>
                              <motion.span
                                className="px-4 py-2 rounded-full bg-gradient-to-r from-[#F5734A] to-[#E85D3A] text-white text-sm font-semibold flex items-center gap-2 cursor-pointer"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <Home className="w-4 h-4" />
                                View
                              </motion.span>
                            </Link>
                            <motion.a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-semibold flex items-center gap-2"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Github className="w-4 h-4" />
                              Code
                            </motion.a>
                          </div>
                        </motion.div>
                        {/* Category Badge */}
                        <Badge className="absolute top-4 left-4 bg-gradient-to-r from-[#21B5A1] to-[#1A9A89] text-white border-0">
                          {project.category}
                        </Badge>
                      </div>

                      <CardHeader className="pb-3">
                        <CardTitle className="text-xl group-hover:text-[#F5734A] transition-colors">
                          {project.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                      </CardHeader>

                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs border-[#F5734A]/30 hover:border-[#F5734A] hover:text-[#F5734A] transition-colors">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}

          {/* GitHub Repos */}
          {activeTab === "github" && (
            <motion.div
              key="github"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Filters */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-8"
              >
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50">
                  <div className="relative flex-1 max-w-md w-full">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                    <Input
                      type="text"
                      placeholder="Search projects..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-12 py-6 rounded-xl border-border/50 focus:border-[#F5734A] focus:ring-[#F5734A]/20"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <Filter className="w-5 h-5 text-muted-foreground" />
                    <select
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value)}
                      className="px-4 py-3 border border-border/50 rounded-xl bg-card text-foreground focus:border-[#F5734A] focus:ring-[#F5734A]/20 transition-colors"
                    >
                      {languages.map((lang) => (
                        <option key={lang} value={lang}>{lang}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </motion.div>

              {loading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-card rounded-2xl p-6 animate-pulse border border-border/50">
                      <div className="h-4 bg-muted rounded-full mb-4 w-3/4" />
                      <div className="h-3 bg-muted rounded-full mb-2" />
                      <div className="h-3 bg-muted rounded-full w-2/3" />
                    </div>
                  ))}
                </div>
              ) : (
                <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredRepos.map((repo) => (
                    <motion.div key={repo.id} variants={itemVariants} layout onHoverStart={() => setHoveredId(repo.id)} onHoverEnd={() => setHoveredId(null)} className="group">
                      <Card className="h-full border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden card-interactive">
                        <motion.div className="h-1 bg-gradient-to-r from-[#F5734A] to-[#21B5A1]" initial={{ scaleX: 0 }} animate={{ scaleX: hoveredId === repo.id ? 1 : 0 }} transition={{ duration: 0.3 }} style={{ transformOrigin: "left" }} />
                        <CardHeader className="pb-4">
                          <CardTitle className="text-lg mb-2 group-hover:text-[#F5734A] transition-colors">
                            <Link href="/" className="hover:underline">
                              {repo.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                            </Link>
                          </CardTitle>
                          <CardDescription className="text-sm line-clamp-2">{repo.description || "No description available"}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {repo.language && (
                              <Badge className={`bg-gradient-to-r ${getLanguageColor(repo.language)} text-white border-0`}>{repo.language}</Badge>
                            )}
                            {repo.topics.slice(0, 2).map((topic) => (
                              <Badge key={topic} variant="outline" className="text-xs border-border/50 hover:border-[#21B5A1] hover:text-[#21B5A1] transition-colors">{topic}</Badge>
                            ))}
                          </div>
                          <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1 hover:text-[#F5734A] transition-colors">
                              <Star className="w-4 h-4" />
                              {repo.stargazers_count}
                            </div>
                            <div className="flex items-center gap-1 hover:text-[#21B5A1] transition-colors">
                              <GitFork className="w-4 h-4" />
                              {repo.forks_count}
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                              <Button variant="outline" size="sm" className="w-full rounded-xl border-border/50 hover:border-[#21B5A1] hover:text-[#21B5A1]" asChild>
                                <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                                  <Github className="w-4 h-4 mr-2" />Code
                                </a>
                              </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                              <Button size="sm" className="w-full rounded-xl btn-primary" asChild>
                                <Link href="/"><Home className="w-4 h-4 mr-2" />View</Link>
                              </Button>
                            </motion.div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {filteredRepos.length === 0 && !loading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
                  <div className="text-6xl mb-4">🔍</div>
                  <p className="text-xl text-muted-foreground">No projects found matching your criteria.</p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* GitHub Link */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="text-center mt-16">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button variant="outline" size="lg" className="rounded-full px-8 hover:border-[#F5734A] hover:text-[#F5734A]" asChild>
              <a href="https://github.com/peterkariri" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <Github className="w-5 h-5" />
                View All on GitHub
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
