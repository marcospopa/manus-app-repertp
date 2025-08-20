# Guía de Despliegue - Panel de Administración

## 🚀 Opciones de Despliegue

### 1. Netlify (Recomendado)
```bash
# Construir el proyecto
npm run build

# Subir carpeta dist/ a Netlify
# O conectar repositorio Git para despliegue automático
```

**Configuración Netlify:**
- Build command: `npm run build`
- Publish directory: `dist`
- Node version: 18+

### 2. Vercel
```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel

# Configurar proyecto
vercel --prod
```

**Configuración Vercel:**
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

### 3. GitHub Pages
```bash
# Instalar gh-pages
npm install --save-dev gh-pages

# Agregar script al package.json
"deploy": "gh-pages -d dist"

# Construir y desplegar
npm run build
npm run deploy
```

### 4. Servidor Propio
```bash
# Construir proyecto
npm run build

# Servir archivos estáticos
# Copiar contenido de dist/ al servidor web
# Configurar servidor para SPA (Single Page Application)
```

## 🔧 Configuración de Servidor

### Apache (.htaccess)
```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
```

### Nginx
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

### Express.js
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(3000);
```

## 🌐 Variables de Entorno

### Desarrollo
```bash
# .env.development
VITE_APP_TITLE="Panel de Administración - DEV"
VITE_API_URL="http://localhost:3001"
VITE_ENV="development"
```

### Producción
```bash
# .env.production
VITE_APP_TITLE="Panel de Administración"
VITE_API_URL="https://api.ministerio.com"
VITE_ENV="production"
```

## 📊 Optimizaciones de Producción

### Bundle Analysis
```bash
# Instalar bundle analyzer
npm install --save-dev rollup-plugin-visualizer

# Agregar a vite.config.js
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      filename: 'dist/stats.html',
      open: true
    })
  ]
});
```

### Performance Optimizations
```javascript
// Lazy loading de páginas
const Members = lazy(() => import('./pages/Members'));
const Songs = lazy(() => import('./pages/Songs'));

// Code splitting por rutas
const router = createBrowserRouter([
  {
    path: "/members",
    element: <Suspense fallback={<Loading />}><Members /></Suspense>
  }
]);
```

### Asset Optimization
```javascript
// vite.config.js
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          ui: ['@radix-ui/react-dialog', '@radix-ui/react-select']
        }
      }
    }
  }
});
```

## 🔒 Seguridad

### Content Security Policy
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               style-src 'self' 'unsafe-inline';
               img-src 'self' data: https:;">
```

### Headers de Seguridad
```javascript
// Express.js middleware
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});
```

## 📱 PWA (Progressive Web App)

### Service Worker
```bash
# Instalar Workbox
npm install --save-dev workbox-webpack-plugin

# Configurar en vite.config.js
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}']
      }
    })
  ]
});
```

### Manifest.json
```json
{
  "name": "Panel de Administración - Ministerio",
  "short_name": "Admin Panel",
  "description": "Gestión completa para ministerios de alabanza",
  "theme_color": "#3E5F44",
  "background_color": "#E8FFD7",
  "display": "standalone",
  "start_url": "/",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

## 🔍 Monitoreo y Analytics

### Error Tracking
```javascript
// Sentry integration
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: import.meta.env.VITE_ENV
});
```

### Performance Monitoring
```javascript
// Web Vitals
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

## 🧪 Testing en Producción

### Smoke Tests
```bash
# Verificar que la aplicación carga
curl -I https://tu-dominio.com

# Verificar rutas principales
curl -I https://tu-dominio.com/members
curl -I https://tu-dominio.com/songs
curl -I https://tu-dominio.com/events
```

### Health Check
```javascript
// Endpoint de salud
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version
  });
});
```

## 📋 Checklist de Despliegue

### Pre-Despliegue
- [ ] Ejecutar `npm run build` sin errores
- [ ] Verificar que todas las rutas funcionan
- [ ] Probar funcionalidades CRUD
- [ ] Verificar responsive design
- [ ] Comprobar performance (Lighthouse)

### Post-Despliegue
- [ ] Verificar que la aplicación carga correctamente
- [ ] Probar navegación entre páginas
- [ ] Verificar que los modales funcionan
- [ ] Comprobar búsquedas y filtros
- [ ] Verificar estadísticas dinámicas

### Monitoreo Continuo
- [ ] Configurar alertas de error
- [ ] Monitorear métricas de performance
- [ ] Revisar logs de acceso
- [ ] Verificar uptime del servicio

## 🔄 CI/CD Pipeline

### GitHub Actions
```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Run tests
      run: npm test
      
    - name: Build project
      run: npm run build
      
    - name: Deploy to Netlify
      uses: nwtgck/actions-netlify@v1.2
      with:
        publish-dir: './dist'
        production-branch: main
      env:
        NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
        NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

## 📞 Soporte y Mantenimiento

### Logs y Debugging
```javascript
// Configurar logging en producción
const logger = {
  info: (message, data) => {
    if (import.meta.env.VITE_ENV === 'production') {
      // Enviar a servicio de logging
    } else {
      console.log(message, data);
    }
  },
  error: (message, error) => {
    if (import.meta.env.VITE_ENV === 'production') {
      // Enviar a servicio de error tracking
    } else {
      console.error(message, error);
    }
  }
};
```

### Backup y Recuperación
- **Código**: Repositorio Git con branches de respaldo
- **Datos**: Backup regular de base de datos (cuando se implemente)
- **Assets**: CDN con múltiples regiones
- **Configuración**: Variables de entorno documentadas

---

**¡Despliegue exitoso! 🚀**

