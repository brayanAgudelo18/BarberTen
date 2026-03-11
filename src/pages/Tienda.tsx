import { useState, useEffect } from 'react'

type Producto = {
  id: string
  nombre: string
  precio: number
  categoria: string
  descripcion: string
  imagen?: string
}

const productos: Producto[] = [
  {
    id: '1',
    nombre: 'Aceite para barba',
    precio: 18,
    categoria: 'Barba',
    descripcion: 'Hidratación profunda con acabado natural y aroma barbershop. Formulado con aceites naturales que nutren la barba y la piel sin dejar sensación grasa. Ideal para uso diario.',
    imagen: 'https://images.unsplash.com/photo-1697301440098-a95844278c2b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '2',
    nombre: 'Cera moldeadora',
    precio: 14,
    categoria: 'Cabello',
    descripcion: 'Fijación media con acabado mate, ideal para uso diario. No engrasa y permite reestilizar durante el día. Aplicación sencilla y resultado natural.',
    imagen: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '3',
    nombre: 'Crema de afeitar',
    precio: 22,
    categoria: 'Barba',
    descripcion: 'Textura cremosa que protege la piel y suaviza la barba. Proporciona un deslizamiento perfecto de la cuchilla y deja la piel hidratada después del afeitado.',
    imagen: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '4',
    nombre: 'Shampoo reparador',
    precio: 20,
    categoria: 'Cabello',
    descripcion: 'Fórmula reparadora para cabello seco o teñido. Con queratina y aceites nutritivos que devuelven el brillo y la suavidad sin pesar.',
    imagen: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '5',
    nombre: 'Peine de madera',
    precio: 12,
    categoria: 'Accesorios',
    descripcion: 'Peine antiestático ideal para barba y bigote. Madera de calidad que no daña el cabello ni genera electricidad estática. Diseño ergonómico.',
    imagen: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '6',
    nombre: 'Tijeras profesionales',
    precio: 45,
    categoria: 'Accesorios',
    descripcion: 'Tijeras de acero inoxidable con filo profesional. Duraderas y precisas, ideales para perfilar barba, bigote y detalles. Acabado satinado.',
    imagen: 'https://images.unsplash.com/photo-1596362601603-b74f6ef166e4?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '7',
    nombre: 'Bálsamo labial',
    precio: 8,
    categoria: 'Cuidado',
    descripcion: 'Bálsamo hidratante con ingredientes naturales. Protege los labios del frío y la sequedad. Sin perfume fuerte, apto para piel sensible.',
    imagen: 'https://images.unsplash.com/photo-1585386959984-a4155223f3f8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '8',
    nombre: 'Kit viaje',
    precio: 35,
    categoria: 'Kits',
    descripcion: 'Kit compacto con lo esencial para tu cuidado diario: cera, peine y tijeras de viaje. Estuche rígido que protege todo el contenido.',
    imagen: 'https://images.unsplash.com/photo-1506617420156-8e4536971650?auto=format&fit=crop&w=900&q=80',
  },
]

const categorias = ['Todos', 'Barba', 'Cabello', 'Accesorios', 'Cuidado', 'Kits']

type ModalProductoProps = {
  producto: Producto
  onCerrar: () => void
  onAñadir: (id: string) => void
}

function ModalProducto({ producto, onCerrar, onAñadir }: ModalProductoProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCerrar()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleEscape)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [onCerrar])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onCerrar}
        aria-hidden="true"
      />
      <div className="modal-producto relative z-10 w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl border border-white/10 bg-slate-800 shadow-2xl flex flex-col sm:flex-row">
        <button
          type="button"
          onClick={onCerrar}
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-amber-500"
          aria-label="Cerrar"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="relative flex-shrink-0 w-full sm:w-1/2 bg-slate-900">
          <div className="aspect-square w-full sm:aspect-auto sm:h-full sm:min-h-[420px]">
            <img
              src={producto.imagen}
              alt={producto.nombre}
              className="h-full w-full object-cover"
            />
          </div>
          <span className="absolute left-4 top-4 rounded-full bg-amber-500/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-900">
            {producto.categoria}
          </span>
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto p-6 sm:p-8">
          <h2 id="modal-title" className="font-display text-2xl font-semibold text-white sm:text-3xl">
            {producto.nombre}
          </h2>
          <p className="mt-4 text-3xl font-bold text-amber-400">
            ${producto.precio}
            <span className="ml-1 text-base font-normal text-gray-400">+ IVA si aplica</span>
          </p>
          <div className="mt-6 border-t border-white/10 pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Descripción</h3>
            <p className="mt-2 leading-relaxed text-gray-300">
              {producto.descripcion}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-6">
            <button
              type="button"
              onClick={() => {
                onAñadir(producto.id)
                onCerrar()
              }}
              className="btn-primary flex-1 min-w-[140px]"
            >
              Añadir al carrito
            </button>
            <button
              type="button"
              onClick={onCerrar}
              className="rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Seguir viendo
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Tienda() {
  const [categoria, setCategoria] = useState('Todos')
  const [carrito, setCarrito] = useState<Record<string, number>>({})
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null)

  const filtrados = categoria === 'Todos'
    ? productos
    : productos.filter((p) => p.categoria === categoria)

  const agregarAlCarrito = (id: string) => {
    setCarrito((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }))
  }

  const totalItems = Object.values(carrito).reduce((a, b) => a + b, 0)

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="text-center">
        <h1 className="section-title">Tienda</h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-300 sm:text-base">
          Selección curada de productos profesionales para cabello, barba y cuidado personal.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {categorias.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoria(cat)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              categoria === cat ? 'bg-amber-500 text-slate-900' : 'bg-white/10 text-gray-200 hover:bg-white/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtrados.map((p) => (
          <article key={p.id} className="card group flex flex-col overflow-hidden">
            <button
              type="button"
              onClick={() => setProductoSeleccionado(p)}
              className="relative block h-40 w-full overflow-hidden sm:h-48 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-inset"
            >
              <img
                src={p.imagen}
                alt={p.nombre}
                className="h-full w-full object-cover transition duration-300 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                <span className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-800 shadow-lg">
                  Ver detalle
                </span>
              </div>
              <span className="absolute left-3 top-3 rounded bg-black/60 px-2 py-0.5 text-xs font-medium text-white">
                {p.categoria}
              </span>
            </button>
            <div className="flex flex-1 flex-col bg-slate-800/80 p-4">
              <h3 className="font-display font-semibold text-white">{p.nombre}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-gray-300">{p.descripcion}</p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="text-lg font-semibold text-amber-400">${p.precio}</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setProductoSeleccionado(p)}
                    className="rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-gray-200 transition hover:bg-white/10"
                  >
                    Ver
                  </button>
                  <button
                    type="button"
                    onClick={() => agregarAlCarrito(p.id)}
                    className="btn-primary text-sm py-1.5 px-3"
                  >
                    Añadir
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {productoSeleccionado && (
        <ModalProducto
          producto={productoSeleccionado}
          onCerrar={() => setProductoSeleccionado(null)}
          onAñadir={agregarAlCarrito}
        />
      )}

      {totalItems > 0 && (
        <div className="fixed bottom-4 right-4 z-40 rounded-xl border border-white/20 bg-slate-800 px-4 py-3 text-white shadow-xl">
          <p className="text-sm font-medium">
            Carrito: <span className="text-amber-400">{totalItems}</span> producto(s)
          </p>
          <p className="text-xs text-gray-400">(Simulación – conectar con backend para compra real)</p>
        </div>
      )}
    </div>
  )
}
