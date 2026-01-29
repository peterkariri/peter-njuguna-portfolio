import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { slug: string } }) {
  try {
    const { slug } = params

    // Mock repository data - in real implementation, fetch from GitHub API
    const mockRepositories = [
      {
        id: 1,
        name: "portfolio-website",
        description: "Modern portfolio website built with Next.js and Tailwind CSS",
        html_url: "https://github.com/peterNjuguna/portfolio-website",
        homepage: "https://peter-njuguna.vercel.app",
        language: "TypeScript",
        stargazers_count: 15,
        forks_count: 3,
        topics: ["nextjs", "tailwindcss", "portfolio", "react"],
        updated_at: "2024-01-15T10:30:00Z",
        created_at: "2023-12-01T08:00:00Z",
        size: 2048,
        default_branch: "main",
      },
      {
        id: 2,
        name: "task-manager-app",
        description: "Full-stack task management application with real-time updates",
        html_url: "https://github.com/peterNjuguna/task-manager-app",
        homepage: "https://task-manager-demo.vercel.app",
        language: "JavaScript",
        stargazers_count: 28,
        forks_count: 7,
        topics: ["react", "nodejs", "mongodb", "express"],
        updated_at: "2024-01-10T14:20:00Z",
        created_at: "2023-11-15T12:00:00Z",
        size: 3072,
        default_branch: "main",
      },
      {
        id: 3,
        name: "ecommerce-platform",
        description: "Modern e-commerce platform with payment integration",
        html_url: "https://github.com/peterNjuguna/ecommerce-platform",
        homepage: "https://ecommerce-demo.vercel.app",
        language: "Python",
        stargazers_count: 42,
        forks_count: 12,
        topics: ["django", "stripe", "postgresql", "ecommerce"],
        updated_at: "2024-01-05T09:15:00Z",
        created_at: "2023-10-20T16:30:00Z",
        size: 4096,
        default_branch: "main",
      },
    ]

    const repository = mockRepositories.find((repo) => repo.name === slug)

    if (!repository) {
      return NextResponse.json({ error: "Repository not found" }, { status: 404 })
    }

    return NextResponse.json(repository)
  } catch (error) {
    console.error("Error fetching repository:", error)
    return NextResponse.json({ error: "Failed to fetch repository" }, { status: 500 })
  }
}
