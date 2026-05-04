"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Terminal, ShoppingCart, Settings, TrendingUp, Smartphone, Zap } from "lucide-react"

const modules = [
  {
    id: "software",
    icon: Terminal,
    name: "Software",
    label: "SERVICIO",
    sublabel: "SISTEMA OPTIMIZADO",
    title: "Software a Medida",
    description: "Desarrollamos soluciones digitales desde cero, diseñadas específicamente para resolver los desafíos únicos de tu negocio. No usamos plantillas; construimos arquitectura robusta, escalable y segura que se adapta a tus procesos, y no al revés.",
    specs: [
      { title: "Arquitectura", subtitle: "Microservicios escalables", value: "Microservicios" },
      { title: "Frontend", subtitle: "React / Vue / Next.js", value: "React / Vue" },
      { title: "Backend", subtitle: "Node.js / Python / Go", value: "Node / Python" },
      { title: "Cloud", subtitle: "AWS / Google Cloud eficiente", value: "AWS / Google" },
    ],
  },
  {
    id: "ecommerce",
    icon: ShoppingCart,
    name: "E-commerce",
    label: "SERVICIO",
    sublabel: "TIENDA ONLINE",
    title: "E-commerce",
    description: "Creamos tiendas online completas y escalables con integración de pagos, gestión de inventario y experiencias de compra optimizadas para maximizar tus conversiones.",
    specs: [
      { title: "Plataforma", subtitle: "Next.js / Shopify", value: "Next.js" },
      { title: "Pagos", subtitle: "Stripe / MercadoPago", value: "Stripe" },
      { title: "Inventario", subtitle: "Gestión en tiempo real", value: "Real-time" },
      { title: "Analytics", subtitle: "Métricas de conversión", value: "GA4 / Mixpanel" },
    ],
  },
  {
    id: "automatizacion",
    icon: Settings,
    name: "Automatización",
    label: "SERVICIO",
    sublabel: "PROCESOS EFICIENTES",
    title: "Automatización",
    description: "Optimizamos tus procesos de negocio mediante automatización inteligente, integrando sistemas, eliminando tareas repetitivas y reduciendo errores humanos.",
    specs: [
      { title: "Workflows", subtitle: "Flujos personalizados", value: "Custom" },
      { title: "Integración", subtitle: "APIs / Webhooks", value: "REST / GraphQL" },
      { title: "Notificaciones", subtitle: "Email / SMS / Push", value: "Multi-canal" },
      { title: "Reportes", subtitle: "Dashboards en tiempo real", value: "Analytics" },
    ],
  },
  {
    id: "crecimiento",
    icon: TrendingUp,
    name: "Crecimiento",
    label: "SERVICIO",
    sublabel: "ESCALABILIDAD",
    title: "Crecimiento",
    description: "Diseñamos arquitecturas que crecen con tu negocio, implementando estrategias de escalabilidad, optimización de performance y análisis de datos para impulsar tu crecimiento.",
    specs: [
      { title: "Infraestructura", subtitle: "Auto-scaling", value: "Kubernetes" },
      { title: "Performance", subtitle: "Optimización continua", value: "CDN / Edge" },
      { title: "Data", subtitle: "Analytics avanzados", value: "Big Data" },
      { title: "Testing", subtitle: "A/B Testing", value: "Feature Flags" },
    ],
  },
  {
    id: "movil",
    icon: Smartphone,
    name: "Móvil",
    label: "SERVICIO",
    sublabel: "APPS NATIVAS",
    title: "Desarrollo Móvil",
    description: "Creamos aplicaciones móviles nativas e híbridas de alto rendimiento para iOS y Android, con experiencias de usuario excepcionales y sincronización en tiempo real.",
    specs: [
      { title: "iOS", subtitle: "Swift / SwiftUI", value: "Nativo" },
      { title: "Android", subtitle: "Kotlin / Compose", value: "Nativo" },
      { title: "Cross-platform", subtitle: "React Native / Flutter", value: "Híbrido" },
      { title: "Backend", subtitle: "Firebase / Supabase", value: "Real-time" },
    ],
  },
  {
    id: "web",
    icon: Zap,
    name: "Web",
    label: "SERVICIO",
    sublabel: "ALTO RENDIMIENTO",
    title: "Desarrollo Web",
    description: "Desarrollamos aplicaciones web modernas y sitios de alto rendimiento con las últimas tecnologías, optimizados para SEO y experiencia de usuario.",
    specs: [
      { title: "Framework", subtitle: "Next.js / Nuxt", value: "React / Vue" },
      { title: "Styling", subtitle: "Tailwind CSS", value: "Modern CSS" },
      { title: "CMS", subtitle: "Headless CMS", value: "Sanity / Strapi" },
      { title: "Deploy", subtitle: "Edge Computing", value: "Vercel / AWS" },
    ],
  },
]

export function ServicesSection() {
  const [activeModule, setActiveModule] = useState(modules[0])

  return (
    <section id="servicios" className="py-20 px-4 bg-white">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-sm text-gray-500 uppercase tracking-wider mb-4 underline underline-offset-4">
            LO QUE HACEMOS
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nuestros <span className="text-[#0066cc]">Servicios</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Soluciones tecnológicas completas para impulsar tu transformación digital
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-64 flex-shrink-0"
          >
            <div className="bg-gray-900 rounded-xl p-4 sticky top-24">
              <span className="text-xs text-gray-400 font-semibold tracking-wider mb-4 block">
                MÓDULOS
              </span>
              <nav className="space-y-1">
                {modules.map((module) => (
                  <button
                    key={module.id}
                    onClick={() => setActiveModule(module)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                      activeModule.id === module.id
                        ? "bg-[#0066cc]/20 text-[#4a9eff] border border-[#0066cc]/30"
                        : "text-gray-400 hover:bg-gray-800 hover:text-white"
                    }`}
                  >
                    <module.icon className="w-5 h-5" />
                    <span className="font-medium">{module.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </motion.div>

          {/* Content */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-gray-900 rounded-xl p-6 md:p-8"
              >
                {/* Labels */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="px-3 py-1 bg-[#0066cc] text-white text-xs font-semibold rounded">
                    {activeModule.label}
                  </span>
                  <span className="text-gray-400 text-sm tracking-wider">
                    {activeModule.sublabel}
                  </span>
                </div>

                {/* Title and icon */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0 border border-gray-700">
                    <activeModule.icon className="w-6 h-6 text-[#4a9eff]" />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                      {activeModule.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {activeModule.description}
                    </p>
                  </div>
                </div>

                {/* Specs grid */}
                <div className="flex flex-col lg:flex-row gap-6 mt-8">
                  {/* Tech cards */}
                  <div className="grid grid-cols-2 gap-4 flex-1">
                    {activeModule.specs.map((spec) => (
                      <div
                        key={spec.title}
                        className="bg-gray-800 rounded-lg p-4 border border-gray-700"
                      >
                        <h4 className="text-white font-semibold">{spec.title}</h4>
                        <p className="text-gray-400 text-sm">{spec.subtitle}</p>
                      </div>
                    ))}
                  </div>

                  {/* Specifications panel */}
                  <div className="lg:w-64 bg-gray-800/50 rounded-lg p-5 border border-gray-700">
                    <div className="flex items-center gap-2 mb-4">
                      <Zap className="w-4 h-4 text-[#4a9eff]" />
                      <span className="text-xs text-gray-400 font-semibold tracking-wider">
                        ESPECIFICACIONES
                      </span>
                    </div>
                    <div className="space-y-4">
                      {activeModule.specs.map((spec) => (
                        <div key={spec.title} className="flex justify-between items-center">
                          <span className="text-gray-400 text-sm">{spec.title}</span>
                          <span className="text-white font-medium text-sm">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
