"use client"

import { motion } from "framer-motion"

interface AnimatedBackgroundProps {
    variant?: "hero" | "subtle" | "particles"
    className?: string
}

export function AnimatedBackground({ variant = "hero", className = "" }: AnimatedBackgroundProps) {
    if (variant === "hero") {
        return (
            <div className={`absolute inset-0 overflow-hidden ${className}`}>
                {/* Main gradient background - Warm Charifund style */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FFF9F5] via-white to-[#F5F9F8] dark:from-[#1a1a1f] dark:via-[#1a1a1f] dark:to-[#1a2220]" />

                {/* Animated blob shapes - Coral/Teal */}
                <motion.div
                    className="absolute -top-40 -right-40 w-96 h-96 rounded-full"
                    style={{
                        background: "linear-gradient(135deg, rgba(245, 115, 74, 0.3), rgba(33, 181, 161, 0.3))",
                        filter: "blur(60px)",
                    }}
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                <motion.div
                    className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full"
                    style={{
                        background: "linear-gradient(135deg, rgba(33, 181, 161, 0.3), rgba(245, 115, 74, 0.3))",
                        filter: "blur(60px)",
                    }}
                    animate={{
                        scale: [1.2, 1, 1.2],
                        rotate: [0, -90, 0],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                {/* Additional floating circle */}
                <motion.div
                    className="absolute top-1/3 right-1/4 w-32 h-32 rounded-full bg-gradient-to-r from-[#F5734A]/20 to-[#21B5A1]/20 blur-2xl"
                    animate={{
                        y: [0, -30, 0],
                        x: [0, 20, 0],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                {/* Decorative dots pattern */}
                <div className="absolute inset-0 decorative-dots opacity-20" />

                {/* Gradient overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>
        )
    }

    if (variant === "subtle") {
        return (
            <div className={`absolute inset-0 overflow-hidden ${className}`}>
                <div className="absolute inset-0 grid-pattern opacity-30" />
                <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-[#F5734A]/5 to-transparent" />
                <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-[#21B5A1]/5 to-transparent" />
            </div>
        )
    }

    if (variant === "particles") {
        return (
            <div className={`absolute inset-0 overflow-hidden ${className}`}>
                <div className="absolute inset-0 grid-pattern opacity-20" />
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            background: i % 2 === 0
                                ? "linear-gradient(135deg, #F5734A, #E85D3A)"
                                : "linear-gradient(135deg, #21B5A1, #1A9A89)",
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.3, 0.8, 0.3],
                            scale: [1, 1.5, 1],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>
        )
    }

    return null
}

interface FloatingShapeProps {
    className?: string
    size?: "sm" | "md" | "lg"
    color?: "coral" | "teal" | "mixed"
    delay?: number
}

export function FloatingShape({
    className = "",
    size = "md",
    color = "mixed",
    delay = 0
}: FloatingShapeProps) {
    const sizeClasses = {
        sm: "w-16 h-16",
        md: "w-24 h-24",
        lg: "w-32 h-32",
    }

    const colorClasses = {
        coral: "from-[#F5734A]/30 to-[#E85D3A]/30",
        teal: "from-[#21B5A1]/30 to-[#1A9A89]/30",
        mixed: "from-[#F5734A]/30 to-[#21B5A1]/30",
    }

    return (
        <motion.div
            className={`absolute ${sizeClasses[size]} rounded-full bg-gradient-to-r ${colorClasses[color]} blur-xl ${className}`}
            animate={{
                y: [0, -20, 0],
                x: [0, 10, 0],
                scale: [1, 1.1, 1],
            }}
            transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay,
            }}
        />
    )
}
