# Guía de Desarrollo - Panel de Administración

## 🏗️ Arquitectura del Proyecto

### Patrón de Diseño
El proyecto sigue un patrón de **componentes funcionales** con **hooks** y **Context API** para gestión de estado.

### Estructura de Componentes

#### Componentes Base
- **Modal.jsx**: Componente modal reutilizable con props configurables
- **Sidebar.jsx**: Navegación lateral con estado activo y colores personalizados
- **ConfirmModal.jsx**: Modal de confirmación para operaciones destructivas

#### Componentes Específicos
Cada entidad tiene su propio modal con funcionalidades CRUD:
- **MemberModal.jsx**: Gestión de miembros con roles múltiples
- **SongModal.jsx**: Gestión de canciones con metadatos musicales
- **SetlistModal.jsx**: Gestión de setlists con drag & drop
- **RehearsalModal.jsx**: Gestión de ensayos con asignación de equipos
- **EventModal.jsx**: Gestión de eventos con tipos y programación

### Páginas Principales
Cada página sigue el mismo patrón de diseño:
1. **Header**: Título y descripción
2. **Search Bar**: Búsqueda en tiempo real
3. **Action Button**: Crear nueva entidad
4. **Content Area**: Tabla o grid de elementos
5. **Stats Cards**: Estadísticas dinámicas
6. **Modals**: Operaciones CRUD

## 🎨 Sistema de Diseño

### Paleta de Colores
```css
:root {
  --green-dark: #3E5F44;    /* Textos principales, elementos base */
  --green-medium: #5E936C;  /* Gradientes, botones secundarios */
  --green-light: #93DA97;   /* Elementos activos, bordes */
  --green-pale: #E8FFD7;    /* Fondos suaves, hover effects */
}
```

### Aplicación de Colores
- **Sidebar**: Gradiente de verde oscuro a medio
- **Headers**: Verde oscuro para títulos principales
- **Botones primarios**: Gradiente verde medio a oscuro
- **Botones secundarios**: Verde claro con hover a medio
- **Bordes**: Verde claro por defecto
- **Fondos**: Verde muy claro para elementos suaves

### Tipografía
- **Títulos principales**: text-4xl font-bold (36px)
- **Subtítulos**: text-lg font-medium (18px)
- **Texto normal**: text-sm (14px)
- **Texto pequeño**: text-xs (12px)

### Espaciado
- **Contenedores**: p-6 (24px padding)
- **Elementos**: mb-4, mb-6 (16px, 24px margin-bottom)
- **Grid gaps**: gap-4, gap-6 (16px, 24px)

## 🔧 Gestión de Estado

### DataContext Structure
```javascript
const DataContext = {
  // Datos
  members: Array,
  teams: Array,
  songs: Array,
  setlists: Array,
  rehearsals: Array,
  events: Array,
  
  // Funciones CRUD para cada entidad
  addMember, updateMember, deleteMember,
  addTeam, updateTeam, deleteTeam,
  addSong, updateSong, deleteSong,
  addSetlist, updateSetlist, deleteSetlist,
  addRehearsal, updateRehearsal, deleteRehearsal,
  addEvent, updateEvent, deleteEvent
}
```

### Patrón de Operaciones CRUD
Todas las operaciones siguen el mismo patrón:

```javascript
// CREATE
const addEntity = (entityData) => {
  const newEntity = { ...entityData, id: `entity_${Date.now()}` };
  setEntities(prev => [...prev, newEntity]);
};

// UPDATE
const updateEntity = (id, entityData) => {
  setEntities(prev => prev.map(entity => 
    entity.id === id ? { ...entity, ...entityData } : entity
  ));
};

// DELETE
const deleteEntity = (id) => {
  setEntities(prev => prev.filter(entity => entity.id !== id));
};
```

## 📝 Convenciones de Código

### Nomenclatura
- **Componentes**: PascalCase (ej: `MemberModal`)
- **Funciones**: camelCase (ej: `handleSubmit`)
- **Variables**: camelCase (ej: `formData`)
- **Constantes**: UPPER_SNAKE_CASE (ej: `DEFAULT_VALUES`)

### Estructura de Archivos
```javascript
// Imports
import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';

// Component
const ComponentName = ({ props }) => {
  // State
  const [localState, setLocalState] = useState(initialValue);
  
  // Context
  const { globalData, globalFunctions } = useData();
  
  // Effects
  useEffect(() => {
    // Effect logic
  }, [dependencies]);
  
  // Handlers
  const handleAction = () => {
    // Handler logic
  };
  
  // Render
  return (
    <div>
      {/* JSX */}
    </div>
  );
};

export default ComponentName;
```

### Props y State
- **Props**: Siempre destructurar en parámetros
- **State**: Usar nombres descriptivos
- **Handlers**: Prefijo `handle` + acción
- **Validaciones**: Objeto `errors` para formularios

## 🎯 Patrones de Implementación

### Modal Pattern
```javascript
const [modal, setModal] = useState({ 
  isOpen: false, 
  mode: 'create', 
  entity: null 
});

const handleCreate = () => setModal({ isOpen: true, mode: 'create', entity: null });
const handleEdit = (entity) => setModal({ isOpen: true, mode: 'edit', entity });
const handleView = (entity) => setModal({ isOpen: true, mode: 'view', entity });
const closeModal = () => setModal({ isOpen: false, mode: 'create', entity: null });
```

### Search Pattern
```javascript
const [searchTerm, setSearchTerm] = useState('');

const filteredEntities = entities.filter(entity =>
  entity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  entity.description?.toLowerCase().includes(searchTerm.toLowerCase())
);
```

### Form Validation Pattern
```javascript
const [errors, setErrors] = useState({});

const validateForm = () => {
  const newErrors = {};
  if (!formData.name.trim()) newErrors.name = 'El nombre es requerido';
  if (!formData.email.includes('@')) newErrors.email = 'Email inválido';
  
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

## 🎨 Styling Guidelines

### Tailwind Classes
- **Contenedores**: `container mx-auto p-6`
- **Cards**: `bg-white rounded-xl shadow-lg`
- **Botones**: `px-6 py-3 rounded-xl transition duration-200`
- **Inputs**: `w-full p-3 border-2 rounded-xl focus:outline-none`
- **Grid**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`

### Responsive Design
```javascript
// Mobile First Approach
className="
  grid grid-cols-1           // Mobile: 1 columna
  md:grid-cols-2            // Tablet: 2 columnas  
  lg:grid-cols-3            // Desktop: 3 columnas
  gap-4 md:gap-6            // Espaciado responsivo
"
```

### Custom Styles
```javascript
// Inline styles para colores específicos
style={{ 
  backgroundColor: '#93DA97',
  borderColor: '#5E936C',
  color: '#3E5F44'
}}

// Hover effects
onMouseEnter={(e) => e.target.style.backgroundColor = '#5E936C'}
onMouseLeave={(e) => e.target.style.backgroundColor = '#93DA97'}
```

## 🔄 Data Flow

### Flujo de Datos
1. **DataContext** provee datos globales
2. **Páginas** consumen datos y muestran listas
3. **Modales** reciben entidad para editar/ver
4. **Formularios** validan y envían datos
5. **Context** actualiza estado global
6. **UI** se re-renderiza automáticamente

### Relaciones entre Entidades
```javascript
// Miembros pertenecen a Equipos
member.teamId -> team.id

// Setlists contienen Canciones
setlist.cancionesId[] -> song.id

// Ensayos asignan Equipos y Canciones
rehearsal.equipoId -> team.id
rehearsal.cancionesId[] -> song.id

// Eventos asignan Equipos y Setlists
event.equiposId[] -> team.id
event.setlistId -> setlist.id
```

## 🧪 Testing Strategy

### Componentes a Testear
- **Renderizado**: Componentes se renderizan correctamente
- **Props**: Props se pasan y usan correctamente
- **Estado**: Estado local se actualiza correctamente
- **Eventos**: Handlers responden a eventos
- **Validaciones**: Formularios validan correctamente

### Casos de Prueba
```javascript
// Ejemplo de casos de prueba
describe('MemberModal', () => {
  test('renders create mode correctly', () => {});
  test('validates required fields', () => {});
  test('submits form with valid data', () => {});
  test('displays errors for invalid data', () => {});
});
```

## 🚀 Performance Optimizations

### React Optimizations
- **useMemo**: Para cálculos costosos
- **useCallback**: Para funciones en dependencias
- **React.memo**: Para componentes que no cambian frecuentemente

### Bundle Optimizations
- **Code Splitting**: Lazy loading de páginas
- **Tree Shaking**: Eliminación de código no usado
- **Asset Optimization**: Compresión de imágenes y archivos

## 🔧 Development Tools

### Recommended Extensions
- **ES7+ React/Redux/React-Native snippets**
- **Tailwind CSS IntelliSense**
- **Auto Rename Tag**
- **Bracket Pair Colorizer**
- **Prettier - Code formatter**

### Debugging
```javascript
// Console logging para debugging
console.log('State:', { formData, errors, modal });

// React Developer Tools
// - Inspeccionar componentes
// - Ver props y state
// - Profiling de performance
```

## 📚 Resources

### Documentation
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)

### Best Practices
- [React Best Practices](https://react.dev/learn/thinking-in-react)
- [JavaScript Clean Code](https://github.com/ryanmcdermott/clean-code-javascript)
- [CSS Guidelines](https://cssguidelin.es/)

---

**Happy Coding! 🚀**

