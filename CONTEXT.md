# SG-SST Manager — Contexto del Proyecto

## Estado actual
- [x] Proyecto Next.js 14 inicializado (App Router, Tailwind, TypeScript)
- [x] shadcn/ui inicializado y componentes base instalados
- [x] Variables de entorno configuradas (.env.local.example)
- [x] Tipos TypeScript definidos (User, Consultor, Empresa, Modulos, Res0312, etc.)
- [x] Constantes definidas (32 módulos, 60 estándares Resolución 0312)
- [x] Configuración y SDK de Firebase implementados (Auth, Firestore, Storage)
- [x] Providers (Theme, Auth) y Hook `useAuth` implementados
- [x] Layout principal y layout de autenticación implementados
- [x] Esquemas de validación Zod para Auth creados
- [x] Tema "Corporate Blue" (modo claro/oscuro) configurado
- [ ] Formularios completos de Login y Registro
- [ ] Dashboards por rol (Consultor / Empresa)
- [ ] Implementación de Módulos (M01-M32)

## Stack y configuración
- Next.js 14.2+ (App Router)
- React 18
- TypeScript 5
- Tailwind CSS v4 + shadcn/ui
- Firebase v11 (Auth, Firestore, Storage)
- React Hook Form + Zod
- next-themes
- Lucide React

## Estructura de archivos
```
sgsst-manager/
├── app/
│   ├── (auth)/
│   │   ├── layout.tsx
│   │   └── login/page.tsx
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── providers/
│   │   └── ThemeProvider.tsx
│   └── ui/ (shadcn components)
├── constants/
│   ├── modulos.ts        (32 Módulos SST)
│   └── resolucion0312.ts (60 Estándares)
├── hooks/
│   └── useAuth.ts        (Context + Hook)
├── lib/
│   ├── firebase/
│   │   ├── config.ts
│   │   ├── auth.ts
│   │   ├── firestore.ts
│   │   └── storage.ts
│   ├── validations/
│   │   └── auth.ts
│   └── utils.ts
├── types/
│   └── index.ts          (Interfaces completas)
├── .env.local.example
├── middleware.ts
└── CONTEXT.md
```

## Colecciones Firestore (Esquema definido en types/index.ts)
- `users`: Perfiles compartidos (Auth)
- `consultores`: Datos de consultores SaaS
- `empresas`: Clientes por consultor
- `empresas/{empresaId}/modulos`: Los 32 módulos
- `empresas/{empresaId}/personal`: Trabajadores
- `empresas/{empresaId}/documentos`: Archivos
- `empresas/{empresaId}/alertas`: Notificaciones

## Decisiones de arquitectura tomadas
- **Autenticación**: Firebase Auth maneja las credenciales, pero se guarda un documento espejo en `users` para metadata de la DB relacional NoSQL.
- **Tipado Fuerte**: Interfaces exactas para todos los documentos de Firestore para evitar errores de tipo en tiempo de ejecución.
- **Context API**: Se usa `AuthProvider` para exponer el usuario, rol globalmente para evitar prop drilling.
- **Sidebars Dinámicos**: Middleware verificará sesión para redirigir, y los layouts cargaran el sidebar según el rol.
- **CSS**: Tema azul corporativo limpio, preparado para "modo oscuro".

## Próximos pasos
1. Completar la UI del formulario de Login (`app/(auth)/login/page.tsx`)
2. Implementar página y formulario de Registro (`app/(auth)/register/page.tsx`)
3. Implementar Sidebar y Topbar base en `components/layout/`
4. Crear layouts protectores para `(consultor)` y `(empresa)`
5. Crear Dashboard base para rol Consultor

## Errores conocidos y pendientes
- Archivo de login actual (`app/(auth)/login/page.tsx`) usa `useForm` de un paquete erróneo, se debe corregir a `react-hook-form`.

## Cómo continuar en una nueva sesión
Revisar este CONTEXT.md, levantar el servidor con `npm run dev` y enfocarse en los "Próximos pasos" (Completar formularios de autenticación usando react-hook-form).
