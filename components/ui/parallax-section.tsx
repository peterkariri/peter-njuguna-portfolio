"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, type ReactNode } from "react"

interface ParallaxSectionProps {
    children: ReactNode
    className?: string
    speed?: number
    direction?: "up" | "down"
}

export function ParallaxSection({
    children,
    className = "",
    speed = 0.5,
    direction = "up"
}: ParallaxSectionProps) {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    })

    const multiplier = direction === "up" ? -1 : 1
    const y = useTransform(scrollYProgress, [0, 1], [0, 100 * speed * multiplier])

    return (
        <div ref={ref} className={`relative overflow-hidden ${className}`}>
            <motion.div style={{ y }}>
                {children}
            </motion.div>
        </div>
    )
}

interface ParallaxLayerProps {
    children: ReactNode
    className?: string
    speed?: number
    offset?: number
}

export function ParallaxLayer({
    children,
    className = "",
    speed = 0.3,
    offset = 0
}: ParallaxLayerProps) {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    })

    const y = useTransform(scrollYProgress, [0, 1], [offset, offset + (200 * speed)])

    return (
        <motion.div
            ref={ref}
            style={{ y }}
            className={`will-change-transform ${className}`}
        >
            {children}
        </motion.div>
    )
}

interface ParallaxContainerProps {
    children: ReactNode
    className?: string
}

export function ParallaxContainer({ children, className = "" }: ParallaxContainerProps) {
    return (
        <div className={`parallax-container ${className}`}>
            {children}
        </div>
    )
}
