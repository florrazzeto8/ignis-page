"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const countries = [
  { name: "Argentina", flag: "🇦🇷" },
  { name: "Colombia", flag: "🇨🇴" },
  { name: "México", flag: "🇲🇽" },
  { name: "Chile", flag: "🇨🇱" },
]

export function GlobalReachSection() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Soluciones alrededor
            </h2>
            <h3 className="text-2xl md:text-3xl font-bold text-[#0066cc] mb-6">
              del Mundo
            </h3>
            
            <p className="text-gray-600 mb-6">
              Empresas en América Latina confían en nuestros servicios. Ignis Solutions ha brindado desarrollos a países como:
            </p>

            <ul className="space-y-3">
              {countries.map((country, index) => (
                <motion.li
                  key={country.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 text-gray-800"
                >
                  <span className="text-2xl" role="img" aria-label={`Bandera de ${country.name}`}>
                    {country.flag}
                  </span>
                  <span>{country.name}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* World Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative w-full aspect-video bg-gradient-to-br from-[#1a1f3c] to-[#2a4f6f] rounded-lg overflow-hidden">
              {/* Dotted world map effect */}
              <svg viewBox="0 0 800 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <pattern id="dots" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.3)" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#dots)" />
                
                {/* Americas highlight */}
                <g opacity="0.8">
                  {/* North America shape approximation */}
                  <ellipse cx="200" cy="120" rx="80" ry="60" fill="rgba(255,255,255,0.15)" />
                  {/* Central America */}
                  <ellipse cx="180" cy="180" rx="30" ry="40" fill="rgba(255,255,255,0.2)" />
                  {/* South America */}
                  <ellipse cx="220" cy="280" rx="50" ry="80" fill="rgba(255,255,255,0.25)" />
                </g>

                {/* Red location dots for countries */}
                <motion.circle
                  cx="230"
                  cy="320"
                  r="5"
                  fill="#ef4444"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.circle
                  cx="210"
                  cy="260"
                  r="5"
                  fill="#ef4444"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                />
                <motion.circle
                  cx="175"
                  cy="180"
                  r="5"
                  fill="#ef4444"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                />
                <motion.circle
                  cx="230"
                  cy="340"
                  r="5"
                  fill="#ef4444"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
                />

                {/* Europe/Africa/Asia hint */}
                <ellipse cx="450" cy="150" rx="60" ry="50" fill="rgba(255,255,255,0.1)" />
                <ellipse cx="480" cy="250" rx="40" ry="60" fill="rgba(255,255,255,0.08)" />
                <ellipse cx="600" cy="180" rx="80" ry="60" fill="rgba(255,255,255,0.08)" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
