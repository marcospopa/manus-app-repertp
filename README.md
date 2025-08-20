# Panel de Administración - Ministerio de Alabanza

Un sistema completo de gestión para ministerios de alabanza y adoración, desarrollado con React, Vite y Tailwind CSS.

## 🎯 Características Principales

### ✅ Gestión Completa de Entidades
- **👥 Miembros**: Administración completa de músicos y cantantes
- **🎵 Equipos**: Organización de grupos de alabanza
- **🎶 Canciones**: Biblioteca musical con detalles completos
- **📋 Setlists**: Listas de canciones para servicios y eventos
- **🎤 Ensayos**: Programación y seguimiento de ensayos
- **📅 Eventos**: Gestión de servicios y eventos especiales

### 🎨 Diseño y Experiencia de Usuario
- **Paleta de colores personalizada** con tonos verdes pasteles
- **Interfaz moderna y responsiva** compatible con dispositivos móviles
- **Navegación intuitiva** con sidebar colorido y numerado
- **Modales interactivos** para operaciones CRUD
- **Búsqueda en tiempo real** en todas las secciones
- **Estadísticas dinámicas** con tarjetas informativas

### 🔧 Funcionalidades Técnicas
- **CRUD completo** para todas las entidades
- **Gestión de estado global** con React Context
- **Validaciones de formulario** en tiempo real
- **Drag & Drop** para reordenar canciones en setlists
- **Datos mock** estructurados para demostración
- **Componentes reutilizables** y modulares

## 🚀 Tecnologías Utilizadas

- **React 18** - Framework de interfaz de usuario
- **Vite** - Herramienta de construcción y desarrollo
- **Tailwind CSS** - Framework de estilos utilitarios
- **React Router DOM** - Navegación entre páginas
- **React Context** - Gestión de estado global
- **JavaScript ES6+** - Lenguaje de programación

## 📁 Estructura del Proyecto

```
admin-panel/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Modal.jsx       # Modal base reutilizable
│   │   ├── Sidebar.jsx     # Navegación lateral
│   │   ├── ConfirmModal.jsx # Modal de confirmación
│   │   ├── MemberModal.jsx  # Modal para miembros
│   │   ├── SongModal.jsx    # Modal para canciones
│   │   ├── RehearsalModal.jsx # Modal para ensayos
│   │   ├── EventModal.jsx   # Modal para eventos
│   │   └── SetlistModal.jsx # Modal para setlists
│   ├── context/            # Gestión de estado
│   │   └── DataContext.jsx # Contexto global de datos
│   ├── pages/              # Páginas principales
│   │   ├── Members.jsx     # Gestión de miembros
│   │   ├── Teams.jsx       # Gestión de equipos
│   │   ├── Songs.jsx       # Gestión de canciones
│   │   ├── Setlists.jsx    # Gestión de setlists
│   │   ├── Rehearsals.jsx  # Gestión de ensayos
│   │   └── Events.jsx      # Gestión de eventos
│   ├── data.js             # Datos mock estructurados
│   ├── App.jsx             # Componente principal
│   └── main.jsx            # Punto de entrada
├── public/                 # Archivos estáticos
├── package.json            # Dependencias y scripts
├── vite.config.js          # Configuración de Vite
├── tailwind.config.js      # Configuración de Tailwind
└── README.md               # Documentación del proyecto
```

## 🎨 Paleta de Colores

El diseño utiliza una paleta de colores verdes pasteles específica:

- **#3E5F44** - Verde oscuro (textos principales, elementos base)
- **#5E936C** - Verde medio (gradientes, botones secundarios)
- **#93DA97** - Verde claro (elementos activos, bordes)
- **#E8FFD7** - Verde muy claro (fondos suaves, hover effects)

## 📊 Datos de Ejemplo

### Miembros (5)
- José Antonio Moya (Cantante, Guitarrista)
- María González (Cantante, Pianista)
- Pedro Ramírez (Baterista)
- Ana López (Bajista, Cantante)
- Luis Martín (Tecladista)

### Equipos (2)
- Equipo A (Servicio principal)
- Equipo de Jóvenes (Servicios juveniles)

### Canciones (5)
- Gran Gozo (Hillsong)
- Digno es el Cordero (Marco Barrientos)
- Reckless Love (Cory Asbury)
- Way Maker (Sinach)
- Cuán Grande es Él (Tradicional)

### Setlists (3)
- Servicio Dominical - Agosto
- Concierto Navideño 2024
- Retiro de Jóvenes - Septiembre

### Ensayos (3)
- Ensayos programados con equipos y canciones asignadas

### Eventos (3)
- Servicio Dominical
- Concierto de Navidad
- Retiro de Jóvenes

## 🛠️ Instalación y Uso

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone [url-del-repositorio]

# Navegar al directorio
cd admin-panel

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

### Scripts Disponibles
```bash
npm run dev          # Servidor de desarrollo
npm run build        # Construcción para producción
npm run preview      # Vista previa de la construcción
npm run lint         # Análisis de código
```

## 🔧 Configuración

### Vite Configuration
El proyecto está configurado para permitir acceso desde hosts externos:

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: ['all']
  }
})
```

### Tailwind Configuration
Configuración personalizada para el proyecto:

```javascript
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'green-dark': '#3E5F44',
        'green-medium': '#5E936C', 
        'green-light': '#93DA97',
        'green-pale': '#E8FFD7'
      }
    }
  },
  plugins: []
}
```

## 📱 Características de Interfaz

### Responsive Design
- **Desktop**: Layout completo con sidebar y contenido principal
- **Tablet**: Adaptación de columnas y espaciado
- **Mobile**: Navegación optimizada para pantallas pequeñas

### Componentes Interactivos
- **Modales**: Crear, ver, editar y eliminar entidades
- **Búsqueda**: Filtrado en tiempo real por múltiples campos
- **Drag & Drop**: Reordenamiento de canciones en setlists
- **Validaciones**: Feedback inmediato en formularios
- **Estadísticas**: Cálculos dinámicos y actualizaciones automáticas

### Navegación
- **Sidebar numerado**: Navegación visual clara entre secciones
- **Breadcrumbs**: Indicación de ubicación actual
- **Estados activos**: Resaltado de sección actual
- **Transiciones suaves**: Animaciones entre estados

## 🔄 Gestión de Estado

### Context API
El proyecto utiliza React Context para gestión de estado global:

```javascript
// Funciones disponibles en DataContext
- addMember, updateMember, deleteMember
- addSong, updateSong, deleteSong  
- addSetlist, updateSetlist, deleteSetlist
- addRehearsal, updateRehearsal, deleteRehearsal
- addEvent, updateEvent, deleteEvent
```

### Estructura de Datos
Cada entidad tiene una estructura consistente con:
- **ID único**: Identificador para operaciones CRUD
- **Campos requeridos**: Validaciones en formularios
- **Relaciones**: Referencias entre entidades (equipos, canciones, etc.)
- **Metadatos**: Fechas de creación, notas adicionales

## 🎯 Casos de Uso

### Para Líderes de Alabanza
- Crear y gestionar setlists para servicios
- Programar ensayos con equipos específicos
- Administrar biblioteca de canciones
- Organizar eventos especiales

### Para Coordinadores
- Gestionar miembros del ministerio
- Asignar roles y equipos
- Programar eventos y servicios
- Generar reportes y estadísticas

### Para Músicos
- Ver ensayos programados
- Consultar setlists asignados
- Acceder a información de canciones
- Revisar eventos próximos

## 🚀 Próximas Mejoras

### Funcionalidades Futuras
- **Autenticación**: Sistema de login y roles
- **Base de datos**: Integración con backend real
- **Reportes**: Generación de PDFs y estadísticas
- **Notificaciones**: Alertas y recordatorios
- **Calendario**: Vista de calendario para eventos
- **Archivos**: Subida de partituras y audios

### Optimizaciones Técnicas
- **Performance**: Lazy loading y optimizaciones
- **Testing**: Pruebas unitarias y de integración
- **PWA**: Aplicación web progresiva
- **Offline**: Funcionalidad sin conexión
- **API**: Integración con servicios externos

## 📄 Licencia

Este proyecto está desarrollado como demostración de capacidades técnicas.

## 👨‍💻 Desarrollador

Desarrollado con React, Vite y Tailwind CSS siguiendo las mejores prácticas de desarrollo frontend moderno.

---

**¡Gracias por revisar este proyecto!** 🎵✨

