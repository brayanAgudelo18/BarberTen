import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Inicio' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/tienda', label: 'Tienda' },
  { to: '/citas', label: 'Reservar cita' },
  { to: '/rifas', label: 'Rifas' },
  { to: '/promociones', label: 'Promociones' },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-[#020617] via-[#0f172a] to-black">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-900/95 text-white backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-amber-500 shadow-lg">
              <span className="text-xs font-bold text-slate-900">BP</span>
            </div>
            <div className="flex flex-col text-left leading-tight">
              <span className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
                Barbería Premium
              </span>
              <span className="hidden text-xs text-gray-400 sm:block">
                Grooming &amp; Store Studio
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full border border-white/20 bg-white/5 p-2 text-white transition hover:bg-white/10 sm:hidden"
            aria-label="Abrir menú"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          <nav className="hidden items-center gap-1 sm:flex">
            {navItems.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition duration-150 ${
                  location.pathname === to
                    ? 'bg-amber-500 text-slate-900'
                    : 'text-gray-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>{label}</span>
              </Link>
            ))}
          </nav>
        </div>

        {menuOpen && (
          <nav className="border-t border-white/10 bg-slate-900/98 px-4 py-3 backdrop-blur-xl sm:hidden">
            <ul className="space-y-1.5">
              {navItems.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-full px-3.5 py-2.5 text-sm font-medium ${
                      location.pathname === to
                        ? 'bg-amber-500 text-slate-900'
                        : 'text-gray-200 hover:bg-white/10'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-white/10 bg-slate-900/90 text-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-amber-400">Barbería Premium</h3>
              <p className="mt-2 text-sm text-gray-300">
                Estudio de barbería y tienda profesional. Experiencia premium para cada visita.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-amber-400/90">Enlaces</h4>
              <ul className="mt-2 space-y-1.5 text-sm">
                {navItems.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="text-gray-300 transition hover:text-amber-400">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-amber-400/90">Contacto</h4>
              <p className="mt-2 text-sm text-gray-300">Tel: (123) 456-7890</p>
              <p className="text-sm text-gray-300">info@barberiapremium.com</p>
            </div>
            <div>
              <h4 className="font-semibold text-amber-400/90">Horario</h4>
              <p className="mt-2 text-sm text-gray-300">Lun - Sáb: 9:00 - 20:00</p>
              <p className="text-sm text-gray-300">Domingo: Cerrado</p>
            </div>
          </div>
          <p className="mt-8 border-t border-white/10 pt-6 text-center text-sm text-gray-400">
            © {new Date().getFullYear()} Barbería Premium. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
