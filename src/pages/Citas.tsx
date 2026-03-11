import { useState } from 'react'

const serviciosCita = [
  { id: '1', nombre: 'Corte clásico', precio: 25 },
  { id: '2', nombre: 'Corte + barba', precio: 40 },
  { id: '3', nombre: 'Barba completa', precio: 20 },
  { id: '4', nombre: 'Corte infantil', precio: 18 },
  { id: '5', nombre: 'Tratamiento capilar', precio: 35 },
  { id: '6', nombre: 'Tinte / Mechas', precio: 50 },
]

const horarios = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
  '17:00', '17:30', '18:00', '18:30', '19:00',
]

export default function Citas() {
  const [paso, setPaso] = useState(1)
  const [servicio, setServicio] = useState('')
  const [fecha, setFecha] = useState('')
  const [hora, setHora] = useState('')
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [email, setEmail] = useState('')
  const [enviado, setEnviado] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (paso === 1 && !servicio) return
    if (paso === 2 && (!fecha || !hora)) return
    if (paso < 3) {
      setPaso(paso + 1)
      return
    }
    setEnviado(true)
  }

  if (enviado) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="card p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="mt-4 font-display text-xl font-semibold text-white">Cita solicitada</h2>
          <p className="mt-2 text-gray-300">
            Te hemos registrado la cita para <strong className="text-white">{fecha}</strong> a las <strong className="text-white">{hora}</strong>.
            Te contactaremos para confirmar. Revisa tu correo.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="text-center">
        <h1 className="section-title">Reservar cita</h1>
        <p className="mx-auto mt-3 max-w-xl text-gray-300">
          Elige servicio, fecha y hora. Rápido y fácil.
        </p>
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className={`h-2 w-12 rounded-full ${paso >= n ? 'bg-amber-500' : 'bg-white/30'}`}
          />
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-8">
        {paso === 1 && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">Paso 1: Elige el servicio</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {serviciosCita.map((s) => (
                <label
                  key={s.id}
                  className={`card flex cursor-pointer items-center justify-between p-4 transition ${
                    servicio === s.id ? 'ring-2 ring-amber-500' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="servicio"
                    value={s.id}
                    checked={servicio === s.id}
                    onChange={() => setServicio(s.id)}
                    className="sr-only"
                  />
                  <span className="font-medium text-white">{s.nombre}</span>
                  <span className="text-amber-400 font-semibold">${s.precio}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {paso === 2 && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">Paso 2: Fecha y hora</h2>
            <div>
              <label htmlFor="fecha" className="block text-sm font-medium text-gray-300">Fecha</label>
              <input
                id="fecha"
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="mt-1 w-full rounded-lg border border-white/20 bg-slate-800/80 px-4 py-2.5 text-white placeholder-gray-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">Hora disponible</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {horarios.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHora(h)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                      hora === h ? 'bg-amber-500 text-slate-900' : 'bg-white/10 text-gray-200 hover:bg-white/20'
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {paso === 3 && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">Paso 3: Tus datos</h2>
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-gray-300">Nombre completo</label>
              <input
                id="nombre"
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="mt-1 w-full rounded-lg border border-white/20 bg-slate-800/80 px-4 py-2.5 text-white placeholder-gray-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                required
              />
            </div>
            <div>
              <label htmlFor="telefono" className="block text-sm font-medium text-gray-300">Teléfono</label>
              <input
                id="telefono"
                type="tel"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                className="mt-1 w-full rounded-lg border border-white/20 bg-slate-800/80 px-4 py-2.5 text-white placeholder-gray-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">Correo electrónico</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-white/20 bg-slate-800/80 px-4 py-2.5 text-white placeholder-gray-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                required
              />
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-between">
          {paso > 1 ? (
            <button
              type="button"
              onClick={() => setPaso(paso - 1)}
              className="btn-secondary"
            >
              Atrás
            </button>
          ) : (
            <span />
          )}
          <button type="submit" className="btn-primary">
            {paso === 3 ? 'Confirmar cita' : 'Siguiente'}
          </button>
        </div>
      </form>
    </div>
  )
}
