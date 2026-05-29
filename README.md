# Reto Frontend React

Aplicación web de cotización de seguros con 3 pantallas: formulario de datos, selección de plan y resumen.

**URL desplegada:** [https://reto-frontend-react.vercel.app/](https://reto-frontend-react.vercel.app/)

## Tech Stack

- **Framework:** React 19 con Vite 8
- **Lenguaje:** TypeScript (strict mode, sin `any`)
- **Routing:** React Router v7 (lazy loading)
- **Estado global:** Context API + hooks
- **Estilos:** SCSS con metodología BEM + TailwindCSS v4
- **Peticiones HTTP:** Axios
- **Testing:** Vitest + React Testing Library
- **Compilador:** React Compiler (auto-memoización)
- **Despliegue:** Vercel

## Arquitectura

El proyecto sigue los principios de **Bulletproof React** (feature-based architecture):

```
src/
├── app/               # App shell (router, provider)
├── components/        # Componentes compartidos
├── config/            # Configuración
├── features/          # Módulos por funcionalidad
│   ├── home/          # Home: formulario de datos
│   ├── plans/         # Planes: selector de plan
│   └── summary/       # Resumen: datos y plan seleccionado
├── lib/               # Utilidades
├── stores/            # Estado global
├── styles/            # Design tokens globales
├── testing/           # Configuración de tests
└── types/             # Tipos compartidos
```

Cada feature contiene su propia carpeta `api/`, `components/`, `types/` y `assets/`, manteniendo todo cohesionado y escalable.

## Instalación

```bash
pnpm install
```

## Ejecución en desarrollo

```bash
pnpm dev
```

## Build de producción

```bash
pnpm build
```

## Preview del build

```bash
pnpm preview
```

## Ejecutar tests

```bash
pnpm test          # una sola ejecución
pnpm test:watch    # modo watch
```

## Linter

```bash
pnpm lint
```

## Flujo de la aplicación

1. **Home** `/` — Ingreso de datos personales (tipo documento, número, teléfono, checkboxes)
2. **Planes** `/plans` — Selección de beneficiario y plan de salud
3. **Resumen** `/summary` — Resumen de datos y plan seleccionado
