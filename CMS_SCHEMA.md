# Wix CMS y separación de datos

| Área | Datos y acceso |
| --- | --- |
| Marca | `GIANHXSiteContent`, portada pública, edición administrativa |
| Portafolio y servicios | `GHXProjects`, `GHXServices`, lectura pública, escritura administrativa |
| Demostraciones y laboratorio | Proyectos clasificados con `contentKind`, donde `demo` y `lab` se distinguen de `client` |
| Clientes | Wix CRM, contacto interno y gestión administrativa |
| NFC | `Profiles`, `GIANHXProductSettings` y `GIANHXRouteRegistry`. Los datos de contacto de perfil están publicados. |
| Menús | `ArmonicoMenuCategories` y `ArmonicoMenuItems`, lectura pública y escritura administrativa |
| Solicitudes | Wix Forms y `GIANHXTickets`, con adjuntos y respuestas custodiados en Forms |
| Historial y contenido privado | `GIANHXTicketHistory` y `GIANHXPrivateContent`, solo administradores |
| Infraestructura | Repositorio Astro, publicación, secrets y respaldos administrados por Wix |

El manifiesto `ops/cms-schema.json` declara los campos nuevos. Los IDs históricos permanecen y las ampliaciones son aditivas. Los datos reales de clientes que no deban aparecer públicamente pertenecen a un repositorio privado, aunque el producto que los acompaña tenga perfil público.

En `GIANHXProductSettings`, usa IDs `stand-dr-juan-carlos-hernandez-guinea`, `armonico-landing` y `armonico-menu`. Su ausencia conserva los valores de referencia. El registro `GIANHXRouteRegistry/demo-menu` apunta a `/menu-demo`.

## Perfiles: diseño GHX (V1.2)

| Campo | Uso |
| --- | --- |
| `style` | `ghx` o vacío activa el diseño GIANHX. Los valores históricos conservan su plantilla. |
| `name`, `role`, `organization`, `sector`, `tagline` | Cabecera: nombre, cargo, organización, etiqueta y frase principal. |
| `photo`, `cover`, `initials`, `accentColor` | Retrato, portada, iniciales sin foto y color de acento (`#rrggbb`). |
| `whatsapp` + `whatsappMessage`, `phone`, `email`, `websiteUrl` + `websiteLabel`, `bookingUrl`, `emergencyPhone` | Botones. Solo aparecen si tienen contenido. |
| `bio`, `services`, `projects`, `events` | Sobre mí, especialidades (separadas por comas o líneas), proyectos y eventos. |
| `location1-4*`, redes, `contentVideo`, `publicDocument` | Sedes, enlaces sociales, video y documento públicos. |
| `firstName`, `lastName` | Nombre y apellidos en la vCard. |
| `order`, `active`, `visibility`, `indexable`, `seo*` | Orden del directorio, publicación y SEO. |
