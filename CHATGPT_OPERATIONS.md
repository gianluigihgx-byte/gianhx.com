# Operaciones desde ChatGPT y Wix

Antes de escribir, confirma el Site ID y que el recurso pertenece a ese sitio. Trabaja con IDs exactos, edita solo los campos solicitados y verifica el resultado público o administrativo correspondiente.

| Solicitud | Operación |
| --- | --- |
| Editar el texto de la portada | En `GIANHXSiteContent` crea o edita el registro con ID `home` y los campos `title`, `highlight` e `intro`. Los textos sin configurar usan la versión base. |
| Crear un servicio o proyecto | Usa `GHXServices` y `GHXProjects`, ordena con `order` y clasifica proyectos con `contentKind` en `client`, `demo` o `lab`. Conserva los slugs existentes. |
| Administrar un perfil público | Usa `Profiles`. Los campos de contacto se publican, mientras que las notas, datos privados y documentos de cliente pertenecen a `GIANHXPrivateContent` o al CRM. |
| Cambiar una imagen, video o PDF público | Conserva el campo `image` o `photo` del recurso. Para proyectos y perfiles genéricos usa `contentVideo`, `publicDocument` y `documentLabel` para adjuntos públicos HTTPS. |
| Cambiar indexación y visibilidad | Para perfiles, usa `visibility` e `indexable` en `Profiles`. Para Armónico y el stand de doctor usa `GIANHXProductSettings` con el ID de ruta y actualiza la indexación de páginas fijas también en Wix SEO. |
| Editar título, descripción o imagen social | En páginas fijas cambia sus etiquetas en Wix SEO. Para perfiles dinámicos usa `seoTitle`, `seoDescription` y `seoImage` en el registro. Comprueba las etiquetas en el HTML final. |
| Publicar un enlace permanente | Valida primero el destino sobre la URL publicada. Crea un registro en `GIANHXRouteRegistry` con un ID público de entre 3 y 64 caracteres, `destination` interno y `enabled: true`. Prueba el 307 sin seguirlo y confirma el destino. |
| Cambiar un menú | Actualiza categorías o ítems de Armónico respetando sus referencias y `sortOrder`. Comprueba el menú y las imágenes en móvil. |
| Crear un ticket a partir de Wix Forms | Obtén únicamente ID, formulario, estado confirmado y contacto enlazado. Busca el ID de envío en `GIANHXTickets`. Si falta, insértalo con el mismo ID, `initialStatus=recibido` y ruta del producto si corresponde. Evita duplicar respuestas privadas en CMS. |
| Añadir estado o nota a un ticket | Añade un evento a `GIANHXTicketHistory` con ID de ticket, estado y nota. El último evento representa el estado actual. No sobrescribas los anteriores. |
| Cambiar infraestructura | Recupera Astro en Code Store, crea respaldo, compila, prueba y publica el SSR con control de revisión. |

## Operaciones de tickets desde terminal

Usa una clave Wix con permisos mínimos de lectura de Wix Forms y lectura/escritura del CMS. Configura `WIX_SITE_ID`, `WIX_FORM_ID` y `WIX_API_KEY` en el entorno autorizado.

```sh
node ops/tickets.mjs import ID_DE_ENVIO /p/slug-del-producto
node ops/tickets.mjs add-history ID_DE_TICKET en-revision "Recibido por el equipo"
node ops/tickets.mjs status ID_DE_TICKET
```

Un reintento con el mismo ID de envío conserva una sola solicitud. El historial admite un ID de evento opcional como quinto argumento posicional después del comando, ID de ticket, estado y nota. Reutiliza ese ID al reintentar una escritura ya iniciada. El flujo de esta versión es administrativo e iniciado por un operador.
