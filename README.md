# SysApp Soft · Sitio corporativo V1.0

Proyecto autónomo React 18 + TypeScript + Vite. Sitio de una página con navegación por secciones, contenido prerenderizado para buscadores, animaciones CSS y SVG, imágenes locales y contacto por correo. No necesita Laravel, MySQL, credenciales ni servicios externos para mostrar la página.

## Instalar en Windows

Requiere Node.js 20.19+ (preferiblemente 22 LTS) y npm. Extraer el ZIP en `C:\dev\projects\sysapp_web_react` (preferir directorio nuevo y vacío). Ejecutar desde PowerShell, una línea por vez:

```powershell
Set-Location C:\dev\projects\sysapp_web_react
npm install
npm run dev -- --host 127.0.0.1 --port 5178 --strictPort
```

Abrir http://127.0.0.1:5178/ . Para producción, detener Vite con Ctrl+C y ejecutar:

```powershell
npm run build
npm run preview -- --host 127.0.0.1 --port 4178 --strictPort
```

El build ejecuta TypeScript, genera los archivos de cliente, renderiza React a HTML estático y elimina el directorio temporal de SSR. El resultado está en `dist/`. El sitio no necesita Node.js en producción.

## Cambios de contenido

- `src/data.ts`: correo, servicios, enlaces de productos y descripciones.
- `src/App.tsx`: estructura y textos.
- `src/Visuals.tsx`: ilustraciones y composición animada de portada.
- `src/styles.css`: identidad y adaptación responsive.
- `public/brand`: logotipo original recortado y adaptado a web, favicon, gráfica social.
- `public/images`: marca y captura real de Benxon. Los otros productos utilizan ilustraciones conceptuales identificadas como tales; sustituirlas por capturas comerciales aprobadas cuando estén disponibles.
- `index.html`, `public/robots.txt`, `public/sitemap.xml`: metadatos y SEO. Si se elige otro dominio, actualizar las URL públicas correspondientes.

## Contacto y enlaces

El formulario prepara un mensaje `mailto:` a `contacto@sysapp.com.mx`, que el visitante debe revisar y enviar desde su cliente de correo. También ofrece copiar el borrador. No almacena información en una base ni afirma que el correo fue enviado. No hay rastreadores incorporados.

Orbana: https://orbana.mx/ . Gandy ID: https://gandyid.com/ . SchoolCore: https://paselista.sysapp.com.mx/ (host anterior recuperado; verificar antes de publicar). Benxon: https://legal.sysapp.com.mx/benxon/support/ (página pública de soporte; actualizar cuando exista una ficha comercial pública). No enlazar a su API ni publicar InvenLink. El centro legal se mantiene como servicio independiente.

## Validación previa a producción

1. Ejecutar `npm install` y `npm run build` satisfactoriamente. Versionar `package-lock.json` generado por npm para despliegues reproducibles; a partir de ese momento usar `npm ci`.
2. Verificar escritorio/móvil, menú, enlaces, formulario y contraste; confirmar direcciones comerciales. Comprobar que `dist/index.html` contenga el texto de la portada (prerender).
3. Ejecutar `npm run preview` y comprobar que los archivos estáticos se cargan.
4. Confirmar raíz HTML del vhost existente de `sysapp.com.mx` por SSH. No asumir la ruta y no modificar el dominio legal ni los otros proyectos.

## Despliegue (Git + archivos estáticos)

Crear repositorio independiente de SysApp, subir este proyecto y `package-lock.json`; no versionar `node_modules`, `.ssr` ni `dist`. Mantener el repositorio fuera de la raíz web. Compilar en local o en un checkout de despliegue con Node. Publicar únicamente `dist/` al directorio confirmado por Nginx, con copia de seguridad previa y permiso de lectura del servidor. No copiar `dist` al árbol de `legal.sysapp.com.mx` ni usar comandos que borren directorios compartidos. Comprobar previamente `nginx -t` si se requiere algún cambio de configuración. No se requieren cambios de Nginx si el vhost existente ya sirve el sitio estático.

Ejemplo de inspección (solo lectura):

```bash
sudo nginx -T 2>/dev/null | grep -nE 'server_name .*sysapp\.com\.mx|root /var/www/sysapp'
```

La raíz exacta y la estrategia de publicación se confirman antes de ejecutar comandos de copia. Mantener los certificados y rutas de renovación existentes.

## Estado del paquete

Se verificó la sintaxis TS/TSX mediante el transpiler disponible. El entorno de creación no tuvo acceso al registro npm, por lo que la instalación real, typecheck completo y build Vite deben ejecutarse en Windows. Los recursos de marca están incluidos y no dependen de enlaces de imágenes externas. 
