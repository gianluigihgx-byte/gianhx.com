# Arquitectura

- **Portafolio público.** `src/layouts/Portfolio.astro` comparte navegación, pie y asistente Gian. Las páginas de servicios y proyectos consultan Wix CMS desde el servidor.
- **Productos.** Las rutas en `src/pages/p` y `src/pages/stand` usan los layouts de perfil y restaurante. El menú de Armónico tiene una capa de acceso a datos en `src/wix/armonico`.
- **Solicitudes.** `/contacto` integra el formulario nativo existente. Wix guarda las solicitudes y administra la notificación. El seguimiento avanzado sigue en el backlog.
- **Laboratorio.** `/laboratorio` presenta demos seleccionadas. Los cambios y datos de desarrollo requieren un entorno aislado.
- **Infraestructura compartida.** `src/wix/sdk.ts` mantiene la autenticación de Wix. La identidad pública y el origen canónico están en `src/portfolio/brand.ts`. Wix administra el sitemap, robots y los metadatos de páginas fijas.

Las rutas de Astro se compilan con `output: "server"`, el adaptador de Wix y `@wix/astro-pages`. La aplicación compañera de producción es `ca9d259f-0c35-4023-9340-f76f78790d77`.

V1.1 usa `src/products/policy.ts` para las decisiones de publicación, metadatos y validación de destinos. `src/portfolio/content.ts` y `src/products/settings.ts` leen ajustes de contenido con valores de respaldo. `src/components/cms/ContentMedia.astro` reutiliza controles de video y documentos públicos. `ops/tickets.mjs` conecta operaciones privadas de Forms, CRM y CMS fuera del frontend.
