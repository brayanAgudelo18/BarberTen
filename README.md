# BarberTen – Barbería Premium

Sistema web para barbería con **servicios**, **tienda**, **reserva de citas**, **rifas** y **promociones**. Desarrollado con React, TypeScript y Tailwind CSS. Diseño responsive y orientado a móvil.

**Demo:** [https://brayanagudelo18.github.io/BarberTen/](https://brayanagudelo18.github.io/BarberTen/)

## Cómo ejecutar en local

```bash
npm install
npm run dev
```

Abre [http://localhost:5173/BarberTen/](http://localhost:5173/BarberTen/) en el navegador (la ruta base es necesaria para que coincida con GitHub Pages).

## Desplegar en GitHub Pages

### Opción 1: Despliegue automático (recomendado)

1. Sube el proyecto al repo [BarberTen](https://github.com/brayanAgudelo18/BarberTen).
2. En el repositorio: **Settings → Pages → Build and deployment → Source**: elige **GitHub Actions**.
3. Cada vez que hagas push a la rama `main`, se construirá y se publicará solo.

### Opción 2: Despliegue manual

```bash
npm install
npm run deploy
```

(Requiere tener `gh-pages` instalado y estar autenticado en GitHub.)

## Estructura

- **Inicio**: presentación y accesos rápidos.
- **Servicios**: listado de servicios con filtros y enlace a reservar.
- **Tienda**: productos por categoría, detalle al clic en la imagen y carrito (simulado).
- **Reservar cita**: flujo en 3 pasos (servicio → fecha/hora → datos).
- **Rifas**: sorteos activos e inscripción con nombre y correo.
- **Promociones**: ofertas por tipo (servicio, tienda, combo).

## Build

```bash
npm run build
```

Los archivos de producción quedan en `dist/`.

## Tecnologías

- React 18
- TypeScript
- Vite
- React Router
- Tailwind CSS
