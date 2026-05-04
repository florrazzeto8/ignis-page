"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import { ContactModal } from "@/components/contact-modal"

export function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const scrollToPortfolio = () => {
    const portfolioSection = document.getElementById("portfolio")
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1a1f3c] via-[#2a3f6f] to-[#1a4f5f]">
        {/* Animated stars background */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10"
          >
            {/* Logo */}
            <div className="relative w-32 h-40 md:w-40 md:h-48">
              <svg viewBox="0 0 100 120" className="h-full w-full drop-shadow-2xl">
                <defs>
                  <linearGradient id="heroFlameGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#00d4ff" />
                    <stop offset="40%" stopColor="#0099ff" />
                    <stop offset="100%" stopColor="#4466ff" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <path
                  d="M50 5 C25 30, 15 55, 20 80 C25 100, 40 115, 50 118 C60 115, 75 100, 80 80 C85 55, 75 30, 50 5 Z"
                  fill="url(#heroFlameGradient)"
                  filter="url(#glow)"
                />
                <path
                  d="M50 35 C38 50, 32 65, 38 85 C42 98, 47 105, 50 108 C53 105, 58 98, 62 85 C68 65, 62 50, 50 35 Z"
                  fill="#1a1f3c"
                  opacity="0.6"
                />
              </svg>
            </div>

            {/* Text */}
            <div className="text-left">
              <motion.h1
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-4xl md:text-6xl font-bold text-white mb-4"
              >
                IGNIS Solutions
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-lg md:text-xl text-cyan-200"
              >
                Impulsando la transformación digital
              </motion.p>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-8 py-3 bg-white text-gray-900 font-semibold rounded-full hover:bg-gray-100 transition-colors shadow-lg"
            >
              Empezar proyecto
            </button>
            <button
              onClick={scrollToPortfolio}
              className="flex items-center gap-2 px-8 py-3 text-white font-medium hover:text-cyan-200 transition-colors"
            >
              Ver casos de éxito
              <ArrowDown className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* Wave decoration at bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full" preserveAspectRatio="none">
            <path
              d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,80 1440,60 L1440,120 L0,120 Z"
              fill="#f8fafc"
            />
          </svg>
        </div>
      </section>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
