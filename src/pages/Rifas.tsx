import { useState } from 'react'

type Rifa = {
  id: string
  titulo: string
  premio: string
  fechaCierre: string
  participantes: number
  imagen?: string
}

const rifas: Rifa[] = [
  {
    id: '1',
    titulo: 'Kit premium barba',
    premio: 'Aceite + cera + peine de madera',
    fechaCierre: '2025-03-31',
    participantes: 124,
    imagen: 'https://images.unsplash.com/photo-1697301440098-a95844278c2b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '2',
    titulo: 'Corte + barba gratis',
    premio: 'Un servicio gratis para el ganador',
    fechaCierre: '2025-04-15',
    participantes: 89,
    imagen: 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '3',
    titulo: 'Productos de la tienda',
    premio: 'Vale de $50 en tienda',
    fechaCierre: '2025-04-30',
    participantes: 203,
    imagen: 'https://images.unsplash.com/photo-1506617420156-8e4536971650?auto=format&fit=crop&w=900&q=80',
  },
]

export default function Rifas() {
  const [inscrito, setInscrito] = useState<Record<string, boolean>>({})
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [rifaSeleccionada, setRifaSeleccionada] = useState<string | null>(null)

  const inscribir = (rifaId: string) => {
    if (!nombre.trim() || !email.trim()) {
      setRifaSeleccionada(rifaId)
      return
    }
    setInscrito((prev) => ({ ...prev, [rifaId]: true }))
    setRifaSeleccionada(null)
    setNombre('')
    setEmail('')
  }

  const formatearFecha = (f: string) => {
    return new Date(f + 'T23:59:59').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="text-center">
        <h1 className="section-title">Rifas</h1>
        <p className="mx-auto mt-3 max-w-2xl text-gray-300">
          Participa en nuestros sorteos. Solo tienes que inscribirte con tu nombre y correo. ¡Suerte!
        </p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rifas.map((r) => (
          <article key={r.id} className="card overflow-hidden p-0">
            <div className="relative h-36 w-full overflow-hidden sm:h-40">
              <img
                src={r.imagen}
                alt={r.titulo}
                className="h-full w-full object-cover transition duration-300 ease-out hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">
                Rifa #{r.id}
              </div>
            </div>
            <div className="bg-slate-800/90 p-5 text-white">
              <h3 className="font-display text-lg font-semibold text-amber-400">{r.titulo}</h3>
              <p className="mt-2 text-sm text-gray-300">Premio: {r.premio}</p>
              <p className="mt-2 text-xs text-gray-400">
                Cierre: {formatearFecha(r.fechaCierre)} · {r.participantes} participantes
              </p>
            </div>
            <div className="bg-slate-800/60 p-4">
              {inscrito[r.id] ? (
                <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/20 py-3 text-center text-sm font-medium text-emerald-300">
                  ✓ Ya estás inscrito en esta rifa
                </div>
              ) : (
                <>
                  {rifaSeleccionada === r.id && (
                    <div className="mb-3 space-y-2">
                      <input
                        type="text"
                        placeholder="Tu nombre"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        className="w-full rounded-lg border border-white/20 bg-slate-800/80 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                      <input
                        type="email"
                        placeholder="Tu correo"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg border border-white/20 bg-slate-800/80 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => inscribir(r.id)}
                    className="btn-primary w-full justify-center"
                  >
                    {rifaSeleccionada === r.id ? 'Confirmar inscripción' : 'Participar'}
                  </button>
                  {rifaSeleccionada === r.id && (
                    <button
                      type="button"
                      onClick={() => setRifaSeleccionada(null)}
                      className="mt-2 w-full text-center text-sm text-gray-400 hover:text-white hover:underline"
                    >
                      Cancelar
                    </button>
                  )}
                </>
              )}
            </div>
          </article>
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-gray-400">
        Los ganadores se anuncian por correo y en redes. Revisa las bases en local.
      </p>
    </div>
  )
}
