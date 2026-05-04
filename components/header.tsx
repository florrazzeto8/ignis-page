"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const products = [
  { name: "Producto 1", href: "#" },
  { name: "Producto 2", href: "#" },
  { name: "Producto 3", href: "#" },
]

export function Header() {
  const [isProductsOpen, setIsProductsOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1a1f3c]/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="relative h-10 w-10">
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <defs>
                  <linearGradient id="flameGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#00d4ff" />
                    <stop offset="50%" stopColor="#0099ff" />
                    <stop offset="100%" stopColor="#3366ff" />
                  </linearGradient>
                </defs>
                <path
                  d="M50 5 C30 25, 20 45, 25 65 C28 78, 38 88, 50 95 C62 88, 72 78, 75 65 C80 45, 70 25, 50 5 Z M50 30 C40 45, 35 55, 40 70 C42 78, 46 82, 50 85 C54 82, 58 78, 60 70 C65 55, 60 45, 50 30 Z"
                  fill="url(#flameGradient)"
                />
              </svg>
            </div>
            <span className="text-lg font-bold text-white">
              IGNIS<br />
              <span className="text-sm font-normal">Solutions</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#servicios" className="text-white hover:text-cyan-400 transition-colors">
              Servicios
            </Link>
            <div
              className="relative"
              onMouseEnter={() => setIsProductsOpen(true)}
              onMouseLeave={() => setIsProductsOpen(false)}
            >
              <button className="flex items-center gap-1 text-white hover:text-cyan-400 transition-colors">
                Productos
                <ChevronDown className={`h-4 w-4 transition-transform ${isProductsOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {isProductsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-48 rounded-lg bg-white shadow-lg py-2"
                  >
                    {products.map((product) => (
                      <Link
                        key={product.name}
                        href={product.href}
                        className="block px-4 py-2 text-gray-800 hover:bg-gray-100 transition-colors"
                      >
                        {product.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <Button className="bg-[#22c55e] hover:bg-[#16a34a] text-white rounded-full px-6">
              Trabaja con Nosotros
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden py-4 border-t border-white/10"
            >
              <div className="flex flex-col gap-4">
                <Link href="#servicios" className="text-white hover:text-cyan-400 transition-colors">
                  Servicios
                </Link>
                <div className="flex flex-col gap-2">
                  <span className="text-white">Productos</span>
                  {products.map((product) => (
                    <Link
                      key={product.name}
                      href={product.href}
                      className="pl-4 text-gray-300 hover:text-cyan-400 transition-colors"
                    >
                      {product.name}
                    </Link>
                  ))}
                </div>
                <Button className="bg-[#22c55e] hover:bg-[#16a34a] text-white rounded-full w-full">
                  Trabaja con Nosotros
                </Button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
