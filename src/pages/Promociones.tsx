import { useState } from 'react'

type Promo = {
  id: string
  titulo: string
  descripcion: string
  descuento: string
  vigencia: string
  tipo: 'servicio' | 'tienda' | 'combo'
}

const promociones: Promo[] = [
  { id: '1', titulo: 'Martes de barba', descripcion: 'Arreglo de barba a mitad de precio todos los martes.', descuento: '50%', vigencia: 'Permanente', tipo: 'servicio' },
  { id: '2', titulo: 'Corte + producto', descripcion: 'Lleva un corte y elige un producto de la tienda con 20% de descuento.', descuento: '20% en producto', vigencia: 'Hasta 30/04', tipo: 'combo' },
  { id: '3', titulo: 'Pack inicio', descripcion: 'Aceite para barba + cera + peine. Precio especial en tienda.', descuento: '15%', vigencia: 'Hasta 15/04', tipo: 'tienda' },
  { id: '4', titulo: 'Primera cita', descripcion: 'Si es tu primera vez con nosotros, 10% de descuento en cualquier servicio.', descuento: '10%', vigencia: 'Siempre', tipo: 'servicio' },
  { id: '5', titulo: 'Cumpleaños', descripcion: 'Presenta tu DNI el mes de tu cumple y llévate un servicio gratis (corte o barba).', descuento: '100%', vigencia: 'Todo el año', tipo: 'servicio' },
]

const tipos = [
  { value: 'todos', label: 'Todas' },
  { value: 'servicio', label: 'Servicios' },
  { value: 'tienda', label: 'Tienda' },
  { value: 'combo', label: 'Combos' },
]

export default function Promociones() {
  const [tipo, setTipo] = useState('todos')

  const filtradas =
    tipo === 'todos'
      ? promociones
      : promociones.filter((p) => p.tipo === tipo)

  const tipoLabel = (t: Promo['tipo']) => {
    switch (t) {
      case 'servicio': return 'Servicio'
      case 'tienda': return 'Tienda'
      case 'combo': return 'Combo'
      default: return t
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="text-center">
        <h1 className="section-title">Promociones</h1>
        <p className="mx-auto mt-3 max-w-2xl text-gray-300">
          Ofertas y descuentos actualizados. Aprovecha las promociones en servicios y tienda.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {tipos.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => setTipo(value)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              tipo === value ? 'bg-amber-500 text-slate-900' : 'bg-white/10 text-gray-200 hover:bg-white/20'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-4">
        {filtradas.map((p) => (
          <article
            key={p.id}
            className="card flex flex-col overflow-hidden sm:flex-row sm:items-center"
          >
            <div className="flex shrink-0 items-center justify-center bg-amber-500/20 px-6 py-4 sm:w-32">
              <span className="font-display text-2xl font-bold text-amber-400">{p.descuento}</span>
            </div>
            <div className="flex-1 p-4 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg font-semibold text-white">{p.titulo}</h3>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium text-gray-200">
                  {tipoLabel(p.tipo)}
                </span>
              </div>
              <p className="mt-2 text-sm text-gray-300">{p.descripcion}</p>
              <p className="mt-2 text-xs font-medium text-amber-400">Vigencia: {p.vigencia}</p>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-gray-400">
        Las promociones pueden variar. Consulta en local o al reservar tu cita.
      </p>
    </div>
  )
}
