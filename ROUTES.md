# Rutas

| Área | Rutas |
| --- | --- |
| Portafolio | `/`, `/servicios`, `/proyectos`, `/sobre-mi`, `/contacto` |
| Demos | `/laboratorio`, `/catalogo-nfc`, `/perfiles`, `/perfil-gian`, `/menu-demo` |
| Perfiles Wix CMS | `/p/[slug]` |
| Perfil y stand del doctor | `/p/dr-juan-carlos-hernandez-guinea`, `/stand/dr-juan-carlos-hernandez-guinea` |
| Armónico Restobar | `/p/armonico-restobar`, `/p/armonico-restobar/menu` |
| Descargas | `/contact/[slug].vcf`, `/portfolio/gianluigi-hernandez.vcf` |
| Infraestructura | `/api/gian`, `/_wix/pages.json`, `/robots.txt`, `/sitemap.xml`, `/pages-sitemap.xml` |

El anfitrión histórico y los slugs de los productos se mantienen para que los materiales NFC y QR existentes puedan resolver. Al probar una URL antigua comprueba el destino final y su contenido, además del código HTTP. Astro también define alias `.html` para las páginas históricas.

V1.1 agrega `/r/{publicId}` y `/indice-perfiles.xml`. Los aliases `.html` se declaran en una fuente compartida y se redirigen al canónico con un código permanente cuando la petición llega al enrutador Astro. Wix también puede servir su propia política para estos aliases en el dominio publicado.

V1.2 agrega `/p/[slug].vcf` (vCard en línea) y `/p/[slug].svg` (QR vectorial) para cada perfil publicado. `/p/[slug]` acepta variantes con mayúsculas o acentos y las redirige al slug canónico; los slugs existentes resuelven exactamente igual que antes.
| Perfil de asesor Grupo Q (Ford y Mazda) | `/p/grupo-q/{agente}` (demo: `/p/grupo-q/gianluigi-hernandez`), tarjeta `/p/grupo-q/{agente}.vcf` |
