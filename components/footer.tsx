"use client"

import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-[#1a1f3c] text-white py-12 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="relative h-10 w-10">
                <svg viewBox="0 0 100 100" className="h-full w-full">
                  <defs>
                    <linearGradient id="footerFlameGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#00d4ff" />
                      <stop offset="50%" stopColor="#0099ff" />
                      <stop offset="100%" stopColor="#3366ff" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M50 5 C30 25, 20 45, 25 65 C28 78, 38 88, 50 95 C62 88, 72 78, 75 65 C80 45, 70 25, 50 5 Z M50 30 C40 45, 35 55, 40 70 C42 78, 46 82, 50 85 C54 82, 58 78, 60 70 C65 55, 60 45, 50 30 Z"
                    fill="url(#footerFlameGradient)"
                  />
                </svg>
              </div>
              <span className="text-lg font-bold">IGNIS Solutions</span>
            </Link>
            <p className="text-gray-400 text-sm">
              Impulsando la transformación digital de empresas en América Latina.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="#" className="hover:text-cyan-400 transition-colors">Desarrollo de Software</Link></li>
              <li><Link href="#" className="hover:text-cyan-400 transition-colors">Desarrollo Web</Link></li>
              <li><Link href="#" className="hover:text-cyan-400 transition-colors">Desarrollo Mobile</Link></li>
              <li><Link href="#" className="hover:text-cyan-400 transition-colors">Consultoría</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>info@ignissolutions.com</li>
              <li>Buenos Aires, Argentina</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} IGNIS Solutions. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
