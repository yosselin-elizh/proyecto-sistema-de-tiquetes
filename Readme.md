# 🎫 Sistema de Mesa de Ayuda

Sistema completo de gestión de tickets y mesa de ayuda desarrollado con React + Vite + TailwindCSS.

## ✨ Características

- 🔐 **Autenticación** con persistencia en localStorage
- 📊 **Dashboard** con estadísticas y gráficos interactivos
- 🎫 **Gestión de Tickets** (CRUD completo)
- 👥 **Gestión de Usuarios** con roles
- 🏢 **Gestión de Áreas** departamentales
- 🎨 **Diseño moderno** con TailwindCSS y animaciones
- 📱 **Responsive** - funciona en todos los dispositivos
- 🔄 **Rutas protegidas** con React Router

## 🚀 Instalación

1. **Instalar dependencias:**
```bash
npm install
```

2. **Iniciar el servidor de desarrollo:**
```bash
npm run dev
```

3. **Abrir en el navegador:**
```
http://localhost:3000
```

## 👤 Credenciales de Prueba

### Jefe de Mesa
- **Email:** admin@mesadeayuda.com
- **Contraseña:** admin123

### Ejecutivo
- **Email:** ejecutivo@mesadeayuda.com
- **Contraseña:** ejecutivo123

### Área
- **Email:** area@mesadeayuda.com
- **Contraseña:** area123

## � Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── ui/             # Componentes UI (Button, Input, Card, Modal)
│   ├── tickets/        # Componentes específicos de tickets
│   ├── users/          # Componentes específicos de usuarios
│   ├── Layout.jsx      # Layout principal con sidebar
│   └── PrivateRoute.jsx # Protección de rutas
├── context/            # Contextos de React
│   └── AuthContext.jsx # Contexto de autenticación
├── pages/              # Páginas de la aplicación
│   ├── Login.jsx       # Página de inicio de sesión
│   ├── Dashboard.jsx   # Dashboard con estadísticas
│   ├── Tickets.jsx     # Gestión de tickets
│   ├── Usuarios.jsx    # Gestión de usuarios
│   ├── Areas.jsx       # Gestión de áreas
│   └── NotFound.jsx    # Página 404
├── services/           # Servicios y API
│   ├── api.js          # Configuración de Axios
│   ├── ticketService.js # Servicio de tickets
│   └── userService.js  # Servicio de usuarios
├── App.jsx             # Componente principal con rutas
├── main.jsx            # Punto de entrada
└── index.css           # Estilos globales
```

## 🎨 Tecnologías Utilizadas

- **React 18** - Librería de UI
- **Vite** - Build tool y dev server
- **React Router DOM** - Enrutamiento
- **TailwindCSS** - Framework de CSS
- **Recharts** - Gráficos y visualizaciones
- **Lucide React** - Iconos
- **React Hook Form** - Manejo de formularios
- **Axios** - Cliente HTTP

## 🔧 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción

## 📋 Funcionalidades Principales

### Dashboard
- Estadísticas en tiempo real
- Gráficos de barras y pie charts
- Actividad reciente
- Métricas de tickets

### Tickets
- Crear, editar y eliminar tickets
- Filtrado por estado
- Búsqueda por texto
- Vista detallada de tickets
- Asignación de responsables
- Gestión de prioridades

### Usuarios
- CRUD completo de usuarios
- Roles: Jefe de Mesa, Ejecutivo, Área
- Búsqueda y filtrado
- Gestión de departamentos

### Áreas
- Visualización de departamentos
- Estadísticas por área
- Empleados por departamento
- Tickets por área

## 🎯 Próximas Mejoras

- [ ] Integración con API real
- [ ] Sistema de notificaciones en tiempo real
- [ ] Chat interno entre usuarios
- [ ] Exportación de reportes (PDF, Excel)
- [ ] Sistema de archivos adjuntos
- [ ] Historial de cambios en tickets
- [ ] Métricas avanzadas y analytics
- [ ] Modo oscuro

## 📝 Notas

Este proyecto utiliza datos simulados (mock data) para demostración. En producción, deberías:

1. Conectar a una API real
2. Implementar autenticación JWT real
3. Agregar validaciones del lado del servidor
4. Implementar manejo de errores robusto
5. Agregar tests unitarios y de integración

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

Desarrollado con ❤️ usando React + Vite + TailwindCSS