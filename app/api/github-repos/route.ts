import { NextResponse } from "next/server"

export async function GET() {
  try {
    // In a real implementation, you would use the GitHub API
    // const response = await fetch('https://api.github.com/users/peterNjuguna/repos', {
    //   headers: {
    //     'Authorization': `token ${process.env.GITHUB_TOKEN}`,
    //     'Accept': 'application/vnd.github.v3+json',
    //   },
    // })

    // For demo purposes, returning mock data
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
      {
        id: 4,
        name: "weather-dashboard",
        description: "Real-time weather dashboard with location-based forecasts",
        html_url: "https://github.com/peterNjuguna/weather-dashboard",
        homepage: "https://weather-dashboard-demo.vercel.app",
        language: "JavaScript",
        stargazers_count: 19,
        forks_count: 5,
        topics: ["react", "weather-api", "dashboard", "responsive"],
        updated_at: "2024-01-08T11:45:00Z",
        created_at: "2023-11-30T14:20:00Z",
        size: 1536,
        default_branch: "main",
      },
      {
        id: 5,
        name: "blog-cms",
        description: "Content management system for blogs with markdown support",
        html_url: "https://github.com/peterNjuguna/blog-cms",
        homepage: "https://blog-cms-demo.vercel.app",
        language: "TypeScript",
        stargazers_count: 33,
        forks_count: 8,
        topics: ["nextjs", "cms", "markdown", "blog"],
        updated_at: "2024-01-12T15:30:00Z",
        created_at: "2023-12-10T10:15:00Z",
        size: 2560,
        default_branch: "main",
      },
      {
        id: 6,
        name: "chat-application",
        description: "Real-time chat application with WebSocket support",
        html_url: "https://github.com/peterNjuguna/chat-application",
        homepage: "https://chat-app-demo.vercel.app",
        language: "JavaScript",
        stargazers_count: 25,
        forks_count: 6,
        topics: ["websocket", "realtime", "chat", "nodejs"],
        updated_at: "2024-01-07T13:20:00Z",
        created_at: "2023-11-25T09:45:00Z",
        size: 1792,
        default_branch: "main",
      },
    ]

    // Sort by updated_at (most recent first)
    const sortedRepos = mockRepositories.sort(
      (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
    )

    return NextResponse.json(sortedRepos)
  } catch (error) {
    console.error("Error fetching repositories:", error)
    return NextResponse.json({ error: "Failed to fetch repositories" }, { status: 500 })
  }
}
