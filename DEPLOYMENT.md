# Despliegue, recuperación y réplica

| Entorno | Site ID | App ID |
| --- | --- | --- |
| Producción | `1dc32c18-c096-46a4-9e02-2b26e4332e11` | `ca9d259f-0c35-4023-9340-f76f78790d77` |
| TEST existente | `dc436bdb-c1e6-4628-ba6d-2e341f5bb937` | Consultar Wix en cada sesión |

## Qué archivo corresponde a cada tarea

- `GIANHX_Source_V1.1.zip` contiene el repositorio Astro, incluyendo paquete y dependencias fijadas, código, recursos, guías y operaciones. No requiere abrirlo en el importador HTML.
- `GIANHX_Deploy_V1.1.zip` contiene `.wix/build-metadata.json`, `dist/_wix/app-manifest.json`, `dist/client/` y `dist/server/`. Es una compilación de Wix Astro SSR vinculada a la aplicación de producción.
- `GIANHX_CMS_Backup_V1.1.zip` contiene el inventario de permisos, esquemas y filas portables, en archivos separados y con los IDs referenciados. El respaldo nativo de Wix cubre cinco colecciones nativas anteriores a la migración. Wix Forms, Members, CRM y Media Manager deben gestionarse con sus propios servicios.
- `GIANHX_Documentation_V1.1.zip` contiene estas guías, el informe comparativo y evidencia resumida.
- El paquete de V1.0 reúne ZIP internos. El error `index.html` aparece cuando se lo intenta cargar como un sitio estático. Su compilación interna tiene el manifiesto SSR y se publica con el mecanismo Wix Astro.

## Recuperar el sitio de producción

1. En Wix, comprueba el Site ID, el App ID, la URL activa y la revisión actual de Code Store. Descarga esa revisión y guárdala como respaldo anterior a la recuperación.
2. Abre el ZIP de fuente de la revisión que quieras restaurar. Verifica que `wix.config.json` corresponda a **producción**. En Node compatible con la versión registrada, ejecuta `npm ci`.
3. Inicia sesión con Wix CLI y ejecuta `npx wix env pull`. Guarda las variables en el entorno autorizado. Mantén `.env*` fuera de los archivos de publicación.
4. Ejecuta `npx wix build` y verifica `.wix/build-metadata.json`, `dist/_wix/app-manifest.json` y los directorios `dist/client` y `dist/server`. Usa la ruta de publicación de una compilación de Wix Astro, con el ZIP de fuente separado y `expectedHeadRevisionId` igual a la revisión vigente.
5. Comprueba las URLs del doctor, el stand, Armónico y el menú, la descarga vCard, los perfiles, el formulario, sus contactos CRM, el alias histórico y los sitemaps. Conserva el mismo Site ID y anfitrión.
6. Si la recuperación además requiere restaurar CMS, identifica solo las colecciones afectadas. El respaldo nativo previo a V1.1 es `439de3cb-6d50-4fc6-9e5e-0227ade23113`. Una restauración de datos reemplaza registros, por lo que primero se revisan cambios posteriores y se obtiene la autorización pertinente. Los ajustes SEO nativos y robots se recuperan por separado desde su configuración anterior.

## Replicar en otro Wix Headless con backend independiente

1. Con autorización, crea desde Wix un proyecto **Wix-managed Headless con Astro**. Habilita Wix CMS y Wix Forms y confirma que el CRM pertenece al nuevo sitio. Anota el **nuevo** Site ID, OAuth Client/Companion App ID y URL. El asistente de subida de archivos estáticos de Wix espera un `index.html` y corresponde a otro flujo.
2. Descomprime la fuente V1.1 en un directorio nuevo. Actualiza `wix.config.json`, la URL de `src/portfolio/brand.ts` y cualquier URL absoluta que represente al destino nuevo. Autentícate en el nuevo Wix y ejecuta `npx wix env pull`. La configuración del SDK sigue en modo ambiente para Astro. No copies archivos de variables, credenciales ni el App ID de producción.
3. Crea las colecciones nativas base con sus IDs a partir de los esquemas del respaldo. Conserva `Profiles`, `GHXServices`, `GHXProjects`, `ArmonicoMenuCategories` y `ArmonicoMenuItems`. Aplica la ampliación de `ops/cms-schema.json` si el esquema importado aún no la contiene. Para referencias, crea primero la colección referenciada y después el campo de referencia. Confirma que tickets, historial y contenido privado son solo administrativos.
4. Importa solo contenido aprobado para el sitio nuevo. Cada JSON incluye `id` y `data`. Usa `id` como `dataItem.id` al insertar y omite `_id`, `_createdDate`, `_updatedDate` y `_owner` dentro de `data`. Importa las categorías de Armónico antes de los ítems para conservar la relación. Para una réplica de desarrollo, sustituye perfiles reales y datos de contacto por datos sintéticos.
5. Copia en el nuevo Media Manager los medios cuyo traslado esté autorizado. Remapea sus referencias `wix:image://` y URLs. Un ZIP del CMS conserva referencias, mientras que los medios alojados en Wix se transfieren de manera independiente.
6. Crea un formulario Wix en el sitio nuevo. Sustituye la URL en `src/portfolio/contact.ts` y configura notificaciones, campos y destinos locales. Mantén el CRM nuevo vacío o sintético. Los IDs de formularios, contactos, miembros y automatizaciones son propios de cada backend. Antes de probar envíos, desactiva avisos o dirígelos a un buzón de pruebas y verifica esa configuración.
7. Ejecuta `npm ci` y `npx wix build` desde la fuente que contiene los IDs nuevos. Publica con el flujo Astro SSR en el Site ID **nuevo**. Multiplica las verificaciones de origen y destino si el proyecto nace de una copia. El ZIP de despliegue de producción no sustituye este paso de recompilación.
8. Comprueba anonimato, roles, CMS, vínculos de Forms con CRM, páginas, vCards, `noindex`, robots y sitemaps de la réplica. Guarda los IDs de los dos entornos y vincula las pruebas al destino correcto.

[Publicación Wix Astro](https://dev.wix.com/docs/api-reference/account-level/sites/skills/upload-a-website-or-html-files)
[Variables de entorno Wix CLI](https://dev.wix.com/docs/wix-cli/cli-for-headless/command-reference/project-commands/env)
[Importar registros por API](https://dev.wix.com/docs/api-reference/business-solutions/cms/data-items/insert-data-item)
