"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Mail, Phone, MapPin, Send, CheckCircle, Github, Linkedin, Twitter, ArrowRight, Video, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedBackground } from "@/components/ui/animated-background"

const contactInfo = [
  { icon: <Mail className="w-6 h-6" />, title: "Email", value: "peternjugunaw25@gmail.com", href: "mailto:peternjugunaw25@gmail.com", color: "from-[#F5734A] to-[#E85D3A]" },
  { icon: <Phone className="w-6 h-6" />, title: "Phone", value: "+254 715 230 825", href: "tel:+254715230825", color: "from-[#21B5A1] to-[#1A9A89]" },
  { icon: <MapPin className="w-6 h-6" />, title: "Location", value: "Eldoret, Kenya", href: "#", color: "from-[#F5734A] to-[#21B5A1]" },
]

const socialLinks = [
  { name: "GitHub", icon: <Github className="w-6 h-6" />, href: "https://github.com/peterkariri", color: "hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900" },
  { name: "LinkedIn", icon: <Linkedin className="w-6 h-6" />, href: "https://linkedin.com/in/peter-njuguna", color: "hover:bg-[#0077B5] hover:text-white" },
  { name: "Twitter", icon: <Twitter className="w-6 h-6" />, href: "https://twitter.com/peternjuguna", color: "hover:bg-[#1DA1F2] hover:text-white" },
]

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)

  // Word count state
  const [wordCount, setWordCount] = useState(0)
  const [showMeetingPrompt, setShowMeetingPrompt] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formData) })
      if (response.ok) { setIsSubmitted(true); setFormData({ name: "", email: "", subject: "", message: "" }); setWordCount(0); setShowMeetingPrompt(false); }
    } catch (error) { console.error("Error submitting form:", error) } finally { setIsSubmitting(false) }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (name === "message") {
      const words = value.trim().split(/\s+/)
      const count = value.trim() === "" ? 0 : words.length
      setWordCount(count)

      if (count > 200 && !showMeetingPrompt) {
        setShowMeetingPrompt(true)
      } else if (count <= 200 && showMeetingPrompt) {
        setShowMeetingPrompt(false)
      }
    }
  }

  return (
    <div className="min-h-screen py-20 relative overflow-hidden">
      <AnimatedBackground variant="subtle" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <motion.span className="inline-block px-4 py-2 rounded-full bg-[#21B5A1]/10 text-[#21B5A1] text-sm font-semibold mb-4" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
            CONTACT
          </motion.span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Get In <span className="gradient-text">Touch</span></h1>
          <div className="w-24 h-1 bg-gradient-to-r from-[#F5734A] to-[#21B5A1] mx-auto mb-8 rounded-full" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Have a project in mind or want to collaborate? I'd love to hear from you!</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-6">Let's <span className="gradient-text">Connect</span></h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology and development. Feel free to reach out through any of the channels below.</p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.a key={info.title} href={info.href} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }} className="flex items-center gap-4 p-5 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 hover:shadow-glow-coral transition-all duration-300 group" whileHover={{ x: 10, scale: 1.02 }}>
                  <div className={`flex-shrink-0 p-3 rounded-xl bg-gradient-to-r ${info.color} text-white group-hover:scale-110 transition-transform duration-300`}>{info.icon}</div>
                  <div>
                    <h3 className="font-semibold text-sm text-muted-foreground">{info.title}</h3>
                    <span className="text-foreground group-hover:text-[#F5734A] transition-colors font-medium">{info.value}</span>
                  </div>
                  <ArrowRight className="w-5 h-5 ml-auto opacity-0 group-hover:opacity-100 text-[#F5734A] transition-all duration-300 transform group-hover:translate-x-1" />
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }}>
              <h3 className="text-xl font-semibold mb-4">Follow Me</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" className={`p-4 rounded-2xl bg-card border border-border/50 transition-all duration-300 ${social.color}`} whileHover={{ y: -5, scale: 1.1 }} whileTap={{ scale: 0.95 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + index * 0.1 }}>
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Meeting Prompt (Mobile/Inline) */}
            <AnimatePresence>
              {showMeetingPrompt && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <Card className="border-[#21B5A1]/50 bg-gradient-to-br from-[#21B5A1]/10 to-transparent mt-8">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-full bg-[#21B5A1]/20 text-[#21B5A1] mt-1">
                          <Video className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-[#21B5A1] mb-2">Let's Hop on a Call!</h3>
                          <p className="text-muted-foreground text-sm mb-4">It looks like you have a comprehensive project in mind. Scheduling a quick Google Meet might be more efficient to discuss the details.</p>
                          <Button className="bg-[#21B5A1] hover:bg-[#1A9A89] text-white rounded-full" onClick={() => window.open('https://meet.google.com/landing', '_blank')}>
                            <Calendar className="w-4 h-4 mr-2" />
                            Schedule Google Meet
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden relative">
              <div className="h-1 bg-gradient-to-r from-[#F5734A] to-[#21B5A1]" />
              <CardHeader>
                <CardTitle className="text-2xl">Send a Message</CardTitle>
                <CardDescription>Fill out the form below and I'll get back to you as soon as possible.</CardDescription>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5, delay: 0.2 }} className="w-20 h-20 rounded-full bg-gradient-to-r from-[#F5734A] to-[#21B5A1] flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-2 gradient-text">Message Sent!</h3>
                    <p className="text-muted-foreground mb-6">Thank you for reaching out. I'll get back to you soon!</p>
                    <Button variant="outline" onClick={() => setIsSubmitted(false)} className="rounded-full hover:border-[#F5734A] hover:text-[#F5734A]">Send Another Message</Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} onFocus={() => setFocusedField("name")} onBlur={() => setFocusedField(null)} required className={`py-6 rounded-xl border-border/50 transition-all duration-300 ${focusedField === "name" ? "border-[#F5734A] ring-2 ring-[#F5734A]/20" : ""}`} />
                      <Input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} onFocus={() => setFocusedField("email")} onBlur={() => setFocusedField(null)} required className={`py-6 rounded-xl border-border/50 transition-all duration-300 ${focusedField === "email" ? "border-[#F5734A] ring-2 ring-[#F5734A]/20" : ""}`} />
                    </div>
                    <Input type="text" name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} onFocus={() => setFocusedField("subject")} onBlur={() => setFocusedField(null)} required className={`py-6 rounded-xl border-border/50 transition-all duration-300 ${focusedField === "subject" ? "border-[#F5734A] ring-2 ring-[#F5734A]/20" : ""}`} />
                    <div className="relative">
                      <Textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} onFocus={() => setFocusedField("message")} onBlur={() => setFocusedField(null)} required rows={6} className={`rounded-xl border-border/50 resize-none transition-all duration-300 ${focusedField === "message" ? "border-[#F5734A] ring-2 ring-[#F5734A]/20" : ""}`} />
                      <div className={`absolute bottom-3 right-3 text-xs transition-colors ${wordCount > 200 ? "text-[#21B5A1] font-semibold" : "text-muted-foreground"}`}>
                        {wordCount} words
                      </div>
                    </div>

                    <AnimatePresence>
                      {showMeetingPrompt && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="p-3 rounded-lg bg-[#21B5A1]/10 text-[#21B5A1] text-sm flex items-center gap-2">
                          <Video className="w-4 h-4 flex-shrink-0" />
                          <span>Detailed inquiry? The option to schedule a call is now available on your left.</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button type="submit" disabled={isSubmitting} className="w-full py-6 rounded-xl btn-primary text-lg font-semibold">
                        {isSubmitting ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-6 h-6 border-2 border-white border-t-transparent rounded-full" /> : <><Send className="w-5 h-5 mr-2" />Send Message</>}
                      </Button>
                    </motion.div>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
