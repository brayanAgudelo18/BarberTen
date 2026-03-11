import { useState } from 'react'
import { Link } from 'react-router-dom'

const servicios = [
  {
    id: '1',
    nombre: 'Corte clásico',
    descripcion: 'Corte de precisión con asesoría de estilo y acabado con producto profesional.',
    precio: 25,
    duracion: '30 min',
    imagen: 'https://images.unsplash.com/photo-1594819047050-99defca8258b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '2',
    nombre: 'Corte + barba',
    descripcion: 'Corte, perfilado de barba y ritual con toalla caliente.',
    precio: 40,
    duracion: '45 min',
    imagen: 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '3',
    nombre: 'Barba completa',
    descripcion: 'Arreglo, perfilado y tratamiento hidratante para barba y piel.',
    precio: 20,
    duracion: '25 min',
    imagen: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '4',
    nombre: 'Corte infantil',
    descripcion: 'Corte pensado para niños, cómodo y rápido, con un trato cercano.',
    precio: 18,
    duracion: '25 min',
    imagen: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '5',
    nombre: 'Tratamiento capilar',
    descripcion: 'Hidratación profunda, masaje y productos específicos según tu tipo de cabello.',
    precio: 35,
    duracion: '40 min',
    imagen: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '6',
    nombre: 'Tinte / Mechas',
    descripcion: 'Color o mechas con diagnóstico previo y tonos personalizados.',
    precio: 50,
    duracion: '60 min',
    imagen: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80',
  },
]

export default function Servicios() {
  const [filtro, setFiltro] = useState<string>('todos')

  const serviciosFiltrados = servicios.filter((s) => {
    if (filtro === 'todos') return true
    if (filtro === 'corte') return s.nombre.toLowerCase().includes('corte')
    if (filtro === 'barba') return s.nombre.toLowerCase().includes('barba')
    if (filtro === 'tratamiento') return s.nombre.toLowerCase().includes('tratamiento') || s.nombre.toLowerCase().includes('tinte')
    return true
  })

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="text-center">
        <h1 className="section-title">Nuestros servicios</h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-300 sm:text-base">
          Servicios de barbería con profesionales y productos de primera. Elige el que más te guste y reserva tu cita online.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2 sm:mt-8">
        <button
          type="button"
          onClick={() => setFiltro('todos')}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            filtro === 'todos' ? 'bg-amber-500 text-slate-900' : 'bg-white/10 text-gray-200 hover:bg-white/20'
          }`}
        >
          Todos
        </button>
        <button
          type="button"
          onClick={() => setFiltro('corte')}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            filtro === 'corte' ? 'bg-amber-500 text-slate-900' : 'bg-white/10 text-gray-200 hover:bg-white/20'
          }`}
        >
          Corte
        </button>
        <button
          type="button"
          onClick={() => setFiltro('barba')}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            filtro === 'barba' ? 'bg-amber-500 text-slate-900' : 'bg-white/10 text-gray-200 hover:bg-white/20'
          }`}
        >
          Barba
        </button>
        <button
          type="button"
          onClick={() => setFiltro('tratamiento')}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            filtro === 'tratamiento' ? 'bg-amber-500 text-slate-900' : 'bg-white/10 text-gray-200 hover:bg-white/20'
          }`}
        >
          Tratamientos
        </button>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {serviciosFiltrados.map((s) => (
          <article key={s.id} className="card overflow-hidden p-0">
            <div className="relative h-40 w-full overflow-hidden sm:h-44">
              <img
                src={s.imagen}
                alt={s.nombre}
                className="h-full w-full object-cover transition duration-300 ease-out hover:scale-105"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
            </div>
            <div className="bg-slate-800/80 p-5 sm:p-6">
              <div className="flex items-start justify-between">
                <h3 className="font-display text-lg font-semibold text-white">{s.nombre}</h3>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium text-gray-200">
                  {s.duracion}
                </span>
              </div>
              <p className="mt-2 text-sm text-gray-300">{s.descripcion}</p>
              <p className="mt-3 text-lg font-semibold text-amber-400">${s.precio}</p>
            </div>
            <div className="border-t border-white/10 bg-slate-800/60 p-4">
              <Link to="/citas" className="btn-primary w-full justify-center">
                Reservar este servicio
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
