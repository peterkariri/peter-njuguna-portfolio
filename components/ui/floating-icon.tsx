"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface FloatingIconProps {
    children: ReactNode
    delay?: number
    intensity?: "subtle" | "normal" | "strong"
    className?: string
}

export function FloatingIcon({ children, delay = 0, intensity = "normal", className = "" }: FloatingIconProps) {
    const amplitudes = { subtle: { y: 5, rotate: 2 }, normal: { y: 10, rotate: 5 }, strong: { y: 15, rotate: 8 } }
    const { y, rotate } = amplitudes[intensity]

    return (
        <motion.div
            className={className}
            animate={{ y: [0, -y, 0], rotate: [0, rotate, -rotate, 0] }}
            transition={{ duration: 6, repeat: Infinity, delay, ease: "easeInOut" }}
        >
            {children}
        </motion.div>
    )
}

interface TechIconProps {
    icon: string
    name: string
    color?: string
    delay?: number
    size?: "sm" | "md" | "lg"
}

export function TechIcon({ icon, name, color = "from-[#F5734A] to-[#21B5A1]", delay = 0, size = "md" }: TechIconProps) {
    const sizeClasses = { sm: "w-12 h-12 text-xl", md: "w-16 h-16 text-2xl", lg: "w-20 h-20 text-3xl" }

    return (
        <FloatingIcon delay={delay} intensity="subtle">
            <motion.div
                className={`${sizeClasses[size]} rounded-2xl bg-gradient-to-r ${color} flex items-center justify-center shadow-lg cursor-pointer`}
                whileHover={{ scale: 1.2, rotate: 10, boxShadow: "0 0 30px rgba(245, 115, 74, 0.5)" }}
                whileTap={{ scale: 0.95 }}
            >
                <span>{icon}</span>
            </motion.div>
            <motion.p className="text-center text-xs font-medium text-muted-foreground mt-2 opacity-0 group-hover:opacity-100 transition-opacity" initial={{ opacity: 0 }} whileHover={{ opacity: 1 }}>
                {name}
            </motion.p>
        </FloatingIcon>
    )
}

interface IconCloudProps {
    icons: Array<{ icon: string; name: string; color?: string }>
    className?: string
}

export function IconCloud({ icons, className = "" }: IconCloudProps) {
    return (
        <div className={`flex flex-wrap justify-center gap-4 ${className}`}>
            {icons.map((item, index) => (
                <TechIcon key={item.name} icon={item.icon} name={item.name} color={item.color} delay={index * 0.3} />
            ))}
        </div>
    )
}
