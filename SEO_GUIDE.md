# SEO, visibilidad e indexación

Wix administra los metadatos, robots y sitemap de las páginas fijas. Sus etiquetas se emiten en Wix hosting y pueden faltar en la compilación local. El catálogo, el stand del doctor y las dos páginas de Armónico usan un único origen de títulos en producción. Cambia allí también las imágenes sociales de los productos fijos.

En los perfiles dinámicos Astro utiliza `seoTitle`, `seoDescription` y `seoImage` cuando existen. Las etiquetas propias salen antes de las etiquetas genéricas que Wix agrega al HTML. La integración documentada de Wix para fichas dinámicas utiliza tipos de aplicaciones soportadas. Los perfiles de este proyecto vienen de una colección CMS nativa propia, por lo que hay que comprobar qué etiquetas añade Wix a esas URLs.

| `visibility` | Efecto |
| --- | --- |
| Sin valor o `listed` | Publicado y elegible para aparecer en el directorio si el perfil está activo |
| `unlisted` | Acceso directo por URL, fuera del directorio y del sitemap de perfiles |
| `unpublished` | Perfil y vCard devuelven 404, fuera del directorio y del sitemap |

`indexable` es independiente en perfiles dinámicos. En `false`, el HTML y la respuesta solicitan `noindex`; el sitemap excluye el perfil. La configuración de un perfil sin valor preserva el comportamiento histórico. Armónico mantiene `noindex` en su configuración nativa y por defecto. Para modificar la indexación de un producto fijo, sincroniza Wix SEO y el registro `GIANHXProductSettings`; revisa el sitemap nativo después.

`/sitemap.xml` y `/pages-sitemap.xml` siguen administrados por Wix. `/indice-perfiles.xml` lista los perfiles activos, visibles e indexables. Las rutas permanentes emiten `X-Robots-Tag: noindex`. El estado de un registro público controla la salida del sitio, mientras que los permisos del CMS controlan la confidencialidad.

[Metadatos Wix Astro](https://dev.wix.com/docs/go-headless/wix-managed-headless/full-integration-astro/feature-guides/seo/about-seo-support)
[Sitemaps Wix Astro](https://dev.wix.com/docs/go-headless/wix-managed-headless/full-integration-astro/feature-guides/seo/about-sitemaps-in-the-astro-integration)
