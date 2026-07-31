# VACOI Angular

Migración independiente del sitio VACOI desde PHP/MySQL a Angular, preparada para Vercel. El proyecto PHP original no se modifica.

## Desarrollo local

Requisitos: Node.js 20.19+ o 22.12+ y npm.

```bash
npm install
npm start
```

Abre `http://localhost:4200`.

La aplicación incluye contenido local de demostración. Inicio, Nosotros, Proyectos, galerías, Contacto y la entrada del panel administrativo funcionan sin XAMPP ni PHP.

## Datos dinámicos con Supabase

1. Crea un proyecto en Supabase.
2. Abre el editor SQL y ejecuta `supabase/schema.sql`.
3. Ejecuta también `supabase/seed.sql`: carga los 16 proyectos reales y los datos del negocio (teléfono, correo, redes) extraídos de la base de datos original de VACOI.
4. En Authentication crea el usuario administrador.
5. Copia la URL y la clave `anon` del proyecto en `public/config.js`:

```js
window.__VACOI_CONFIG__ = {
  supabaseUrl: 'https://TU-PROYECTO.supabase.co',
  supabaseAnonKey: 'TU-CLAVE-ANON'
};
```

No uses la clave `service_role` en el navegador. Al configurar Supabase, el formulario de contacto almacena solicitudes y `/admin` habilita autenticación. Las políticas incluidas permiten lectura pública del catálogo y restringen la administración a usuarios autenticados.

Mientras las tablas estén vacías, el catálogo local migrado seguirá visible. **Importante:** en cuanto la tabla `projects` tenga una sola fila, el catálogo local deja de mostrarse por completo y solo se ven los proyectos de Supabase. Por eso conviene ejecutar `seed.sql` antes de publicar nada desde `/admin` — así no desaparecen los 16 proyectos existentes.

## Imágenes migradas

Las fotografías originales ocupan más de 1.8 GB. Para generar recursos WebP optimizados se incluyó:

```bash
bash scripts/migrate-images.sh /ruta/al/proyecto-php public/assets
```

El repositorio migrado ya contiene el resultado necesario; no hace falta ejecutar el script normalmente.

## Desplegar en Vercel

```bash
npm run build
npx vercel
```

También puedes importar el repositorio desde el panel de Vercel. `vercel.json` ya establece el directorio de salida y el fallback de rutas de Angular.

## Diferencias respecto a PHP

- PHP, sesiones y MySQL local fueron eliminados del frontend.
- El catálogo tiene un fallback estático generado con los proyectos existentes.
- Supabase reemplaza MySQL, sesiones, solicitudes y almacenamiento dinámico.
- Las imágenes fueron convertidas a WebP y limitadas a 1920 px para reducir el despliegue.
