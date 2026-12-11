# GIANHX

- Valida producción por el Site ID `1dc32c18-c096-46a4-9e02-2b26e4332e11` y recupera la revisión actual de Wix Code Store antes de editar. TEST usa otro Site ID y otro backend.
- Conserva slugs, rutas de QR/NFC, IDs de colecciones y enlaces vigentes. Para nuevos enlaces físicos utiliza `/r/{publicId}` después de verificar su destino.
- Trata `Profiles`, catálogos, configuraciones públicas y el registro de enlaces como datos públicos. Usa Wix CRM y las colecciones administrativas para información privada. Conserva historial de tickets.
- Respalda datos antes de modificar esquemas y prueba el SSR con datos sintéticos. Una prueba de formulario requiere notificaciones aisladas y backend de prueba comprobado.
- Mantén las variables de entorno fuera del código y de los ZIP. Publica compilaciones con el formato Wix Astro SSR y la revisión esperada.
- Solicita autorización para crear sitios, comprar o conectar dominios, activar servicios con cargo o reemplazar datos de forma irreversible.
- Sitio bilingüe (regla de Gianluigi, diciembre de 2026). Cada versión nueva del sitio y del perfil `/p/gianluigi-hernandez` se hace en español y en inglés, con el mismo significado. El español conserva sus direcciones; el inglés vive en `/en/...`. Los pares de rutas están en `src/i18n/index.ts`, las plantillas compartidas en `src/views/*` y el contenido del CMS en inglés en `src/i18n/content-en.ts`. Los perfiles de clientes no se traducen.
- Cada actualización se publica y se respalda en GitHub (`main` de gianluigihgx-byte/gianhx.com y la rama de trabajo), con su entrada en `CHANGELOG.md`.
