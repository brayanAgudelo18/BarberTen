import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <section
        className="relative overflow-hidden py-16 text-barber-cream sm:py-24"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(2,6,23,0.92), rgba(15,23,42,0.95)), url('https://images.unsplash.com/photo-1599937577325-f4dfdaa4cd29?auto=format&fit=crop&w=1400&q=80')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#020617]/95 to-transparent" />

        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 text-center sm:flex-row sm:items-center sm:gap-10 sm:px-6">
          <div className="sm:w-1/2">
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Barbería premium para tu
              <span className="block text-amber-400">mejor versión</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base text-gray-200 sm:text-lg">
              Cortes de precisión, cuidado de barba y una tienda completa de grooming. Reserva tu cita en segundos y aprovecha nuestras promociones.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 sm:justify-start">
              <Link to="/citas" className="btn-primary">
                Reservar cita
              </Link>
              <Link to="/tienda" className="btn-secondary">
                Ver tienda
              </Link>
            </div>
          </div>

          <div className="mt-10 w-full sm:mt-0 sm:w-1/2">
            <div className="mx-auto max-w-xs overflow-hidden rounded-3xl border border-white/20 bg-slate-800/80 shadow-xl backdrop-blur-md sm:max-w-sm">
              <img
                src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=80"
                alt="Cliente en barbería profesional"
                className="h-64 w-full object-cover sm:h-80"
                loading="lazy"
              />
              <div className="flex items-center justify-between px-4 py-3 text-left">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-amber-400">
                    Experiencia premium
                  </p>
                  <p className="text-sm text-gray-200">
                    Agenda online · Pagos en local
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  ★ 4.9 / 5
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="section-title text-center">¿Qué ofrecemos?</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Link to="/servicios" className="card group p-6 text-left">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400 group-hover:bg-amber-500/30">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
              </svg>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-white">Servicios</h3>
            <p className="mt-2 text-sm text-gray-300">
              Corte, barba, tratamientos y más. Profesionales con los mejores productos.
            </p>
            <span className="mt-3 inline-flex items-center text-sm font-medium text-amber-400 group-hover:underline">
              Ver servicios →
            </span>
          </Link>

          <Link to="/tienda" className="card group p-6 text-left">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400 group-hover:bg-amber-500/30">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-white">Tienda</h3>
            <p className="mt-2 text-sm text-gray-300">
              Cremas, aceites, peines y accesorios. Lleva el estilo a casa.
            </p>
            <span className="mt-3 inline-flex items-center text-sm font-medium text-amber-400 group-hover:underline">
              Ir a la tienda →
            </span>
          </Link>

          <Link to="/citas" className="card group p-6 text-left">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400 group-hover:bg-amber-500/30">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-white">Reservar cita</h3>
            <p className="mt-2 text-sm text-gray-300">
              Elige día, hora y servicio. Rápido y sin complicaciones.
            </p>
            <span className="mt-3 inline-flex items-center text-sm font-medium text-amber-400 group-hover:underline">
              Reservar ahora →
            </span>
          </Link>
        </div>
      </section>

      <section className="bg-slate-800/40 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-slate-800/90 p-6 text-white sm:flex-row sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-amber-400 sm:text-3xl">
                Promociones del mes
              </h2>
              <p className="mt-2 text-gray-300">
                Descuentos en servicios y productos. Revisa las condiciones.
              </p>
            </div>
            <Link to="/promociones" className="btn-primary shrink-0">
              Ver promociones
            </Link>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-slate-800/90 p-6 text-white sm:flex-row sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-amber-400 sm:text-3xl">
                Participa en nuestras rifas
              </h2>
              <p className="mt-2 text-gray-300">
                Sorteos de productos y servicios. ¡Puedes ser el ganador!
              </p>
            </div>
            <Link to="/rifas" className="btn-secondary shrink-0">
              Ver rifas
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
