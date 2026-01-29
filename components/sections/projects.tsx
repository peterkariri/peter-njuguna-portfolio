"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Github, ExternalLink, Star, GitFork } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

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

export default function Projects() {
  const [repositories, setRepositories] = useState<Repository[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRepositories = async () => {
      try {
        const response = await fetch("/api/github-repos")
        const data = await response.json()
        setRepositories(data.slice(0, 6)) // Show top 6 repositories
      } catch (error) {
        console.error("Error fetching repositories:", error)
        // Fallback data for demo
        setRepositories([
          {
            id: 1,
            name: "portfolio-website",
            description: "Modern portfolio website built with Next.js and Tailwind CSS",
            html_url: "https://peternjugunalab.vercel.app/",
            homepage: "https://peternjugunalab.vercel.app/",
            language: "TypeScript",
            stargazers_count: 15,
            forks_count: 3,
            topics: ["nextjs", "tailwindcss", "portfolio"],
            updated_at: "2024-01-15T10:30:00Z",
          },
          {
            id: 2,
            name: "Bodasafe",
            description: "Full-stack bodaboda management application with real-time updates",
            html_url: "https://bodasafe.vercel.app/",
            homepage: "https://bodasafe.vercel.app/",
            language: "JavaScript",
            stargazers_count: 28,
            forks_count: 7,
            topics: ["react", "nodejs", "mongodb"],
            updated_at: "2024-01-10T14:20:00Z",
          },
          {
            id: 3,
            name: "School Website",
            description: "Modern School Website platform with payment integration",
            html_url: "https://acaciaschool.co.ke/",
            homepage: "https://acaciaschool.co.ke/",
            language: "Python",
            stargazers_count: 42,
            forks_count: 12,
            topics: ["django", "stripe", "postgresql"],
            updated_at: "2024-01-05T09:15:00Z",
          },
          {
            id: 4,
            name: "Athlete website with payment intergration",
            description: "Modern sports/business platform with payment integration",
            html_url: "https://techrun.co.ke/",
            homepage: "https://techrun.co.ke/",
            language: "Python",
            stargazers_count: 42,
            forks_count: 12,
            topics: ["django", "stripe", "postgresql"],
            updated_at: "2024-01-05T09:15:00Z",
          },
          {
            id: 5,
            name: "Athlete website with payment intergration",
            description: "Modern sports/business platform with payment integration",
            html_url: "https://techrun.co.ke/",
            homepage: "https://techrun.co.ke/",
            language: "Python",
            stargazers_count: 42,
            forks_count: 12,
            topics: ["django", "stripe", "postgresql"],
            updated_at: "2024-01-05T09:15:00Z",
          },
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchRepositories()
  }, [])

  const getLanguageColor = (language: string) => {
    const colors: { [key: string]: string } = {
      JavaScript: "bg-yellow-500",
      TypeScript: "bg-blue-500",
      Python: "bg-green-500",
      Java: "bg-orange-500",
      React: "bg-cyan-500",
      "C++": "bg-purple-500",
    }
    return colors[language] || "bg-gray-500"
  }

  if (loading) {
    return (
      <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">My Projects</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-lg p-6 animate-pulse">
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded mb-4" />
                <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded mb-2" />
                <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-2/3" />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">My Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8" />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and passion for development
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {repositories.map((repo) => (
            <motion.div key={repo.id} variants={itemVariants}>
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 group">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2 group-hover:text-blue-600 transition-colors">
                        {repo.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                      </CardTitle>
                      <CardDescription className="text-sm">
                        {repo.description || "No description available"}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {repo.language && (
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${getLanguageColor(repo.language)}`} />
                        {repo.language}
                      </Badge>
                    )}
                    {repo.topics.slice(0, 2).map((topic) => (
                      <Badge key={topic} variant="outline" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      {repo.stargazers_count}
                    </div>
                    <div className="flex items-center gap-1">
                      <GitFork className="w-4 h-4" />
                      {repo.forks_count}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-1" />
                        Code
                      </a>
                    </Button>
                    {repo.homepage && (
                      <Button size="sm" asChild>
                        <a href={repo.homepage} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-1" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" asChild>
            <a href="https://github.com/peterkariri" target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2" />
              View All Projects on GitHub
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
