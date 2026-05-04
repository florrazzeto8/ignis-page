"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function AboutSection() {
  return (
    <section id="sobre-nosotros" className="py-20 px-4 bg-[#f8fafc]">
      <div className="mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-sm text-gray-500 uppercase tracking-wider mb-8 underline underline-offset-4"
        >
          SOBRE NOSOTROS
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto">
              {/* Background circle */}
              <div className="absolute inset-0 bg-cyan-100 rounded-full transform scale-90" />
              
              {/* Team illustration SVG */}
              <svg viewBox="0 0 400 350" className="relative z-10 w-full h-auto">
                {/* Person 1 - Standing with laptop */}
                <g>
                  <ellipse cx="120" cy="320" rx="40" ry="10" fill="#e0e7ff" />
                  <rect x="100" y="200" width="40" height="120" fill="#1e40af" rx="4" />
                  <circle cx="120" cy="170" r="25" fill="#fcd5b8" />
                  <rect x="85" y="195" width="70" height="50" fill="#60a5fa" rx="4" />
                  <path d="M95 245 L95 320" stroke="#1e40af" strokeWidth="12" strokeLinecap="round" />
                  <path d="M145 245 L145 320" stroke="#1e40af" strokeWidth="12" strokeLinecap="round" />
                  <rect x="80" y="175" width="80" height="8" fill="#374151" rx="2" />
                </g>

                {/* Person 2 - Sitting with coffee */}
                <g>
                  <ellipse cx="220" cy="320" rx="50" ry="10" fill="#e0e7ff" />
                  <rect x="180" y="250" width="80" height="40" fill="#60a5fa" rx="4" />
                  <circle cx="220" cy="220" r="22" fill="#fcd5b8" />
                  <rect x="195" y="242" width="50" height="35" fill="#93c5fd" rx="4" />
                  <path d="M195 285 L180 320" stroke="#1e40af" strokeWidth="10" strokeLinecap="round" />
                  <path d="M245 285 L260 320" stroke="#1e40af" strokeWidth="10" strokeLinecap="round" />
                  <rect x="200" y="195" width="40" height="12" fill="#374151" rx="2" />
                  {/* Coffee cup */}
                  <rect x="260" y="230" width="15" height="20" fill="#f59e0b" rx="2" />
                </g>

                {/* Person 3 - Standing */}
                <g>
                  <ellipse cx="320" cy="320" rx="35" ry="10" fill="#e0e7ff" />
                  <rect x="300" y="200" width="40" height="120" fill="#1e40af" rx="4" />
                  <circle cx="320" cy="165" r="23" fill="#fcd5b8" />
                  <rect x="290" y="190" width="60" height="45" fill="#3b82f6" rx="4" />
                  <path d="M305 235 L305 320" stroke="#1e40af" strokeWidth="10" strokeLinecap="round" />
                  <path d="M335 235 L335 320" stroke="#1e40af" strokeWidth="10" strokeLinecap="round" />
                </g>
              </svg>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              IGNIS Solutions:
            </h2>
            <h3 className="text-2xl md:text-3xl font-bold text-[#0066cc] mb-6">
              Software Factory
            </h3>
            
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Somos una empresa Argentina de tecnología enfocada en apoyar a Start-Ups y a otras empresas a impulsar su transformación digital brindando servicios de desarrollo de software, ampliación de equipos, consultorías en temas tecnológicos e Investigación y Desarrollo (I+D).
              </p>
              <p>
                Nuestro equipo formado por diversos perfiles profesionales nos permite implementar diversas tecnologías para apoyarlo en cualquier fase del ciclo de vida del desarrollo de software.
              </p>
              <p>
                Nuestras metodologías ágiles, nos permite construir rápidamente aplicaciones, web y software adaptado a las necesidades de su negocio manteniendo un alto estándar de calidad a través de un riguroso proceso de control y testing.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
