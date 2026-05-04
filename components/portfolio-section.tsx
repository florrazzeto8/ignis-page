"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { useRef } from "react"

const projects = [
  {
    id: 1,
    category: "SOFTWARE A MEDIDA",
    title: "Sistema de Stock",
    description: "Control total en tiempo real. Sistema operativo completo para gestión de inventario y ventas.",
    tags: ["React", "Node.js", "Real-time"],
    isPrivate: true,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Captura%20de%20pantalla%202026-05-04%20010655-56MBzFrhMtdNjeLAnHV0hS6CWdgjFW.png",
  },
  {
    id: 2,
    category: "AUTOMATIZACIÓN",
    title: "Tienda Marista",
    description: "Tienda unificada que automatiza la gestión de pagos externos directamente a Google Sheets.",
    tags: ["Automation", "E-commerce", "Sheets API"],
    isPrivate: false,
    link: "#",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Captura%20de%20pantalla%202026-05-04%20010705-y2DB1oORWAHkMdmbRzLddhpvaI0sI1.png",
  },
  {
    id: 3,
    category: "E-COMMERCE",
    title: "Plataforma de Ventas",
    description: "Sistema de comercio electrónico escalable con pasarela de pagos integrada y gestión de inventario.",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
    isPrivate: true,
    image: null,
  },
  {
    id: 4,
    category: "MÓVIL",
    title: "App de Delivery",
    description: "Aplicación móvil para gestión de entregas en tiempo real con tracking GPS y notificaciones push.",
    tags: ["React Native", "Firebase", "Maps API"],
    isPrivate: false,
    link: "#",
    image: null,
  },
]

export function PortfolioSection() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollToCard = (index: number) => {
    const container = scrollRef.current
    if (container) {
      const cards = container.querySelectorAll('[data-card]')
      if (cards[index]) {
        cards[index].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
      }
    }
  }

  return (
    <section id="portfolio" className="py-20 bg-[#f8fafc]">
      <div className="mx-auto max-w-7xl px-4 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm text-gray-500 uppercase tracking-wider mb-4 underline underline-offset-4">
            NUESTRO TRABAJO
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Portfolio
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Conoce algunos de los proyectos que hemos desarrollado para nuestros clientes
          </p>
        </motion.div>
      </div>

      {/* Horizontal Scroll Carousel */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-8 px-4 md:px-8"
        style={{ 
          scrollbarWidth: 'none', 
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch',
          scrollSnapType: 'x mandatory'
        }}
      >
        {/* Spacer for centering first card */}
        <div className="shrink-0 w-[2.5%] md:w-[5%]" />
        
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            data-card
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="shrink-0 w-[90%] md:w-[85%] lg:w-[80%]"
            style={{ scrollSnapAlign: 'center' }}
          >
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Image Column */}
                <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 p-6 md:p-8 flex items-center justify-center min-h-[280px] md:min-h-[380px]">
                  {project.image ? (
                    <div className="relative w-full h-full">
                      {/* Back laptop mockup */}
                      <div className="absolute -top-2 -left-4 w-[85%] transform -rotate-6 opacity-70 z-0">
                        <div className="bg-gray-800 rounded-t-lg p-1.5 shadow-xl">
                          <div className="bg-gray-900 rounded aspect-[16/10] overflow-hidden">
                            <Image
                              src={project.image}
                              alt=""
                              fill
                              className="object-cover opacity-50"
                            />
                          </div>
                        </div>
                        <div className="bg-gray-700 h-2 rounded-b-lg" />
                      </div>
                      
                      {/* Front laptop mockup */}
                      <div className="relative z-10 w-full max-w-md ml-auto">
                        <div className="bg-gray-800 rounded-t-lg p-2 shadow-2xl">
                          <div className="flex gap-1.5 mb-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                          </div>
                          <div className="bg-gray-900 rounded aspect-[16/10] overflow-hidden relative">
                            <Image
                              src={project.image}
                              alt={project.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                        </div>
                        <div className="bg-gray-700 h-3 rounded-b-lg" />
                        <div className="bg-gray-600 h-1 w-1/2 mx-auto rounded-b" />
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full max-w-md">
                      {/* Back laptop */}
                      <div className="absolute -top-4 -left-8 w-3/4 transform -rotate-6 opacity-70">
                        <div className="bg-gray-800 rounded-t-lg p-1.5">
                          <div className="bg-gray-900 rounded aspect-video" />
                        </div>
                        <div className="bg-gray-700 h-2 rounded-b-lg" />
                      </div>
                      
                      {/* Front laptop */}
                      <div className="relative z-10">
                        <div className="bg-gray-800 rounded-t-lg p-2">
                          <div className="flex gap-1.5 mb-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                          </div>
                          <div className="bg-gray-900 rounded aspect-video flex items-center justify-center p-4">
                            <div className="space-y-2 w-full">
                              <div className="h-2 bg-gray-700 rounded w-3/4" />
                              <div className="h-2 bg-gray-700 rounded w-1/2" />
                              <div className="h-2 bg-gray-700 rounded w-2/3" />
                            </div>
                          </div>
                        </div>
                        <div className="bg-gray-700 h-3 rounded-b-lg" />
                        <div className="bg-gray-600 h-1 w-1/2 mx-auto rounded-b" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Content Column */}
                <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center">
                  {/* Category Label */}
                  <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-[#0066cc] bg-blue-50 rounded-full w-fit mb-4">
                    {project.category}
                  </span>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tags/Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 text-sm text-gray-700 bg-gray-100 rounded-full border border-gray-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Button */}
                  {project.isPrivate ? (
                    <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                      PROYECTO PRIVADO
                    </span>
                  ) : (
                    <a
                      href={project.link}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 uppercase tracking-wider hover:text-[#0066cc] transition-colors group"
                    >
                      VER PROYECTO
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Spacer for centering last card */}
        <div className="shrink-0 w-[2.5%] md:w-[5%]" />
      </div>

      {/* Scroll indicator dots */}
      <div className="flex justify-center gap-2 mt-6">
        {projects.map((project, index) => (
          <button
            key={project.id}
            onClick={() => scrollToCard(index)}
            className="w-2.5 h-2.5 rounded-full bg-gray-300 hover:bg-[#0066cc] transition-colors focus:outline-none focus:ring-2 focus:ring-[#0066cc] focus:ring-offset-2"
            aria-label={`Ver proyecto ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
