"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Mail } from "lucide-react"
import Link from "next/link"

interface StickyCTAProps {
    threshold?: number
    href?: string
    label?: string
}

export function StickyCTA({ threshold = 0.5, href = "/contact", label = "Get In Touch" }: StickyCTAProps) {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY
            const documentHeight = document.documentElement.scrollHeight - window.innerHeight
            const scrollPercentage = scrollPosition / documentHeight
            setIsVisible(scrollPercentage > threshold)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [threshold])

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 20 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="fixed bottom-6 right-6 z-50"
                >
                    <Link href={href}>
                        <motion.button
                            className="flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#F5734A] to-[#E85D3A] text-white font-semibold shadow-glow-coral transition-shadow duration-300"
                            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(245, 115, 74, 0.6)" }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Mail className="w-5 h-5" />
                            <span className="hidden sm:inline">{label}</span>
                        </motion.button>
                    </Link>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
