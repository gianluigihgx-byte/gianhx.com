# Cambios

## GIANHX — Production V1.0

- Actualización de la marca visible a GIANHX y relación con Gianluigi Hernández y Gian.
- Identidad compartida centralizada. Enlaces a formularios y productos basados en los identificadores existentes.
- La página de contacto indica cómo enviar una cotización, una solicitud de cambio o un reporte.
- Documentación de CMS, rutas, SEO, operaciones y recuperación.

## GIANHX — Production V1.1

- Respaldo portable de fuente y compilación Wix Astro SSR, con documentación de recuperación.
- Campos de administración para portada, publicaciones, medios y SEO de perfiles.
- Registro de enlaces internos permanentes y un sitemap para perfiles.
- Colecciones privadas y herramienta administrativa de tickets con historial.
- Tipografía local, candidatos AVIF, consultas simultáneas en portada y pausa de animación fuera de pantalla.

## GIANHX — Production V1.2

- Diseño de perfil GIANHX "señal NFC" (`src/components/GhxProfile.astro`, estilos y script en `public/ghx/`). Se activa con `style = ghx` o con el campo Estilo vacío. Las plantillas históricas (doctor, Estela, IFG, seguros, medico-hgx y las muestras) no cambian.
- `/p/<slug>.vcf`: ficha de contacto servida en línea para que el teléfono abra "nuevo contacto". `/p/<slug>.svg`: QR vectorial descargable que apunta a `https://www.gianhx.com/p/<slug>`. Ambos funcionan para todos los perfiles publicados.
- Búsqueda tolerante de perfiles: la coincidencia exacta del Slug va primero; mayúsculas, acentos o un Slug vacío resuelven por el slug normalizado y redirigen (301) a la dirección canónica.
- Directorio de `/perfiles#sectores` con tarjetas animadas, ordenadas por "Orden del directorio" y con los mismos enlaces.
- Campos nuevos en `Profiles` (solo añadidos): `bio`, `cover`, `accentColor`, `initials`, `whatsappMessage`, `firstName`, `lastName`.
- Verificación: 35 de 36 rutas históricas idénticas byte a byte a la compilación anterior con datos sintéticos; solo cambia `/perfiles`.

## GIANHX — Production V1.3

- Capa de movimiento y marca "la señal" en todo el portafolio, con momento firma en la portada.
- Perfiles de clientes con apertura NFC en su color, entrada coreografiada, efectos por plantilla y barra flotante con Compartir, QR descargable y Guardar contacto.
- Verificación: las 40 rutas comprobadas responden igual que en V1.2 y ninguna página pierde enlaces.

## GIANHX — Production V1.4

- Perfil de equipo GIANHX (`style = ghx-team`, `src/components/GhxTeamProfile.astro`, `public/ghx/team.*`): la tarjeta impresa cobra vida. Abre con el giro de la tarjeta (frente con Gian → reverso), el visor lima enfoca la fotografía, semitonos lima y violeta vivos, nombre estampado, teléfono destacado, QR de puntos con Gian al centro (descargable) y Gian asomándose al final.
- Primer perfil de equipo: `/p/mauricio-zelaya` (Asesor Comercial).
- Los perfiles existentes quedan idénticos byte a byte.

## GIANHX — Production V1.5

- Perfil del CEO (`/p/gianluigi-hernandez`, estilos y script en `public/ghx/ceo.*`): la tarjeta impresa con una capa Matrix. Terminal de bienvenida ("Despierta… / GIANHX te encontró. / Sigue al gato naranja."), lluvia de código con glifos GIANHX, nombre que se decodifica desde la lluvia, visor con lluvia dentro del retrato y credencial "Acceso: CEO", presentación como salida de terminal, "Elige tu pastilla" (Servicios, Portafolio, Contacto), reverso vivo con QR de puntos y Gian.
- Misma dirección, mismo archivo de contacto (`/portfolio/gianluigi-hernandez.vcf`, ahora con cargo de CEO y URL de gianhx.com) y mismos enlaces.

## GIANHX — Production V1.6

- Perfil de Estela Marisher rediseñado con su marca (azul petróleo, aguamarina, rosa, crema; Playfair Display + Manrope) y su idea "de adentro hacia afuera": retrato en forma orgánica con anillos Ser → Hacer → Equipo → Empresa, camino del punto A al punto B en coaching.
- Contenido nuevo editado desde su texto: tres pilares para empresas, cinco ejes de formación (acordeón), coaching (bases, método, para quién es y para quién no), inversión (sesión $40, Programa Metamorfosis $120 con cuotas), trayectoria y contacto.
- Tres guías gratuitas descargables (comprimidas de 42 MB a 4.9 MB) en `/profiles/estela/`.
- Anclas conservadas: `#servicios`, `#agendar`, `#eventos`, `#proyectos`, `#estela-contact`.

## GIANHX — Production V1.7

- Perfil de Gerardo Machado, fotógrafo (`style = gerardo`, `src/components/GerardoProfile.astro`, `public/profiles/gerardo/`): "cuarto oscuro". Apertura con luz roja de seguridad y su firma escribiéndose, retrato que se revela como una copia colgada de una pinza, cifras como pantalla de cámara, "Mis mundos" como tira de negativos con enlaces a su portafolio, cita, sobre mí, testimonios y contacto.

## GIANHX — Production V1.8

- Armónico Restobar: bienvenida con el logotipo bajo un barrido de luz y tres ondas armónicas que se aplanan en un telón (una vez por visita, se salta con un toque), barra fija de categorías con indicador deslizante y buscador, tarjetas con el precio sobre la foto y la "carta" de cada platillo (foto que crece desde la tarjeta, WhatsApp con el platillo escrito, compartir, anterior/siguiente, deslizar para cerrar, botón Atrás del teléfono, enlace directo `#platillo-…`). Portada con foto por categoría. Misma paleta, mismas fotos, mismas direcciones y anclas.

## GIANHX — Production V1.9

- Armónico Restobar: capa de animación premium (solo `public/armonico/ui.css` y `ui.js`, versión `?v=2`). Las fotos aparecen despacio con un fundido suave. Los títulos se revelan palabra por palabra. El texto de los botones rueda al pasar el cursor. Las reseñas entran escalonadas y sus estrellas se encienden una a una. La carta del platillo abre en cascada. Respeta "reducir movimiento". Sin cambios en enlaces, anclas, contenido ni CMS.

## GIANHX — Production V1.10

- Dr. Juan Carlos Hernández Guinea: el botón "Guardar contacto" entrega su tarjeta completa (`src/profiles/doctor-card.ts`), en `/contact/dr-juan-carlos-hernandez-guinea.vcf` y en `/p/dr-juan-carlos-hernandez-guinea.vcf`. Incluye cuatro teléfonos con su etiqueta, dos correos, dos direcciones, título, organización, WhatsApp, Instagram, perfil digital y foto. En iPhone abre "Crear contacto". En Android ya no cambia el botón por una llamada: descarga la tarjeta para Contactos. Las etiquetas, el segundo correo y las direcciones vienen de los archivos de contacto del doctor. Los números y la foto vienen del CMS. Las demás tarjetas no cambian.

## GIANHX — Production V1.11

- Dr. Guinea: el botón principal dice "Info y citas por WhatsApp". "Cómo llegar" de Clínicas Médicas abre el lugar de Google Maps que eligió el doctor (`maps.app.goo.gl/D8SxVCnTHFqUf3ba6`). Las reseñas no cambian. El botón "Guardar contacto" apunta a `…vcf?v=2`, para que los teléfonos que guardaron la página antigua pidan la tarjeta completa (el enlace sin `?v=2` sigue funcionando).

## GIANHX — Production V1.12

- Dr. Guinea en Android: "Guardar contacto" (en la página y en la barra flotante) abre directamente el formulario "Crear contacto" de Android con los datos ya llenos, sin descargar archivo. Incluye nombre, empresa, cargo, tres teléfonos con su etiqueta, dos correos con etiqueta y la dirección de Clínicas Médicas. El cuarto teléfono, la dirección de Santa Elena y los enlaces van en Notas. Si el teléfono no admite esa apertura, descarga la tarjeta completa como antes. iPhone no cambia.

## GIANHX — Production V1.13

- Perfil de Gianluigi Hernández: la terminal escribe un poco más lento. "Sigue al gato naranja." se ve en un panel oscuro, más grande y nítido, y se queda más tiempo en pantalla. Después la tarjeta impresa gira (frente con Gian y GIANHX, reverso con el nombre y "CEO y fundador"), como en el perfil de Mauricio Zelaya, y luego abre el perfil como antes. Tocar la intro la salta.
- Foto de Gianluigi en el retrato del perfil, con Gian asomándose por el borde inferior. También se usa en la vista previa al compartir (og:image), en la tarjeta de contacto (.vcf), en su tarjeta del directorio de perfiles, en "Sobre mí" y en los datos estructurados. Archivos: `public/portfolio/gianluigi-*`.

## GIANHX — Production V1.14

- "Sobre mí" rediseñada como experiencia con animación en scroll (`src/pages/sobre-mi.astro`, estilos y script en `public/ghx/about/`). La foto de Gianluigi se funde con la página, sin marco. El titular "La curiosidad… ¡dio vida al gato!" entra palabra por palabra. "Multi" y "disciplina" llegan desde lados opuestos y se unen con el scroll, cada mitad con su propio tratamiento. Gian aparece con sudadera y responde al tocarlo. Las cuatro disciplinas entran conectadas por una línea que se dibuja, cada una con su ícono animado. Cierra con "Cuéntame tu proyecto" (`/contacto#solicitud`). El texto nuevo parte del texto de Gianluigi e integra el original. Se respeta "reducir movimiento". El resto del sitio no cambia.

## GIANHX — Production V1.15

- Contacto: el formulario ya no es un iframe externo. Es el formulario nativo del sitio, "GHX | Solicitudes desde el portafolio" (`a78c261e-b8f5-49e4-b60a-26ba9249540d`), dibujado desde su esquema en vivo con el código oficial de Wix Forms (`src/wix/forms/`, `src/hooks/forms/`, isla `src/components/forms/ContactForm.tsx`). Las respuestas llegan al panel de Wix (Formularios → Envíos) y crean o actualizan el contacto en el CRM. Si se editan los campos en el panel, la página los sigue sin cambiar código.
- Rediseño de la página: el formulario es el protagonista, con validación y mensajes en español, y un estado de "Recibido" con Gian. Al lado quedan WhatsApp, correo y el chat de Gian. Se quitaron la numeración 01–04 y el botón "Ir al formulario". Animación en scroll. El ancla `#solicitud` se conserva.

## GIANHX — Production V1.16

- "Sobre mí": nueva foto de Gianluigi en la portada (`public/ghx/about/gianluigi-v2-*.webp`). Lo demás no cambia.

## GIANHX — Production V1.17

- Nuevo perfil de asesor de Grupo Q (Ford y Mazda) en `/p/grupo-q/{agente}`. La demo usa los datos de Gianluigi (`/p/grupo-q/gianluigi-hernandez`, noindex). Intro: una tarjeta propia de Grupo Q (asfalto, línea de carril, logos de Ford y Mazda) por la que pasan dos llantas que dejan su huella y levantan polvo; luego gira al nombre del asesor y abre el perfil. El perfil incluye WhatsApp, llamada, contacto (.vcf) y compartir; manuales técnicos por marca y modelo, con prueba de manejo; la lista de requisitos para financiar por segmento, marcable, que arma el mensaje de lo que falta; la sala de ventas y sus reseñas; y una calificación del asesor por WhatsApp. Datos en `src/profiles/grupoq.ts`. Los enlaces de manuales y formularios quedan vacíos hasta recibir sus URL; mientras tanto, cada botón ofrece pedirlos por WhatsApp.

## GIANHX — Production V1.18

- Reorganización del sitio para que se entienda rápido. El menú queda así: Inicio · Servicios · Proyectos · Perfiles · Sobre mí · Contacto. Laboratorio sale del menú y su dirección `/laboratorio` redirige a `/proyectos`; `/catalogo-nfc` redirige a `/perfiles`.
- Inicio: mensaje directo (tarjetas NFC, sitios web, automatizaciones). Debajo, una explicación animada de la tarjeta NFC en tres pasos con el precio desde $45, los servicios en acordeón con una mini animación cada uno, los proyectos destacados y un cierre "¿Hablamos?". Se quitaron la cinta de palabras y el bloque de terminal.
- Servicios es ahora el catálogo. Las Tarjetas NFC van primero: cómo funcionan, un espacio para un video futuro (`nfcVideo` en `src/portfolio/offer.ts`) y los planes Estándar $45 y Plus $65, de pago único, con las actualizaciones cotizadas aparte. Debajo, el resto de servicios del CMS (GHXServices) con lo que incluye cada uno; agregar o quitar servicios en el panel cambia el catálogo. Las anclas antiguas siguen funcionando.
- Proyectos: portafolio con tarjetas grandes y filtros (Sitios web, NFC y perfiles, Menús). La demo antigua de perfil queda fuera de la lista.
- Perfiles: vitrina con 6 ejemplos elegidos (`showcase` en `offer.ts`), que corren en vivo dentro de un teléfono. Los demás perfiles y las muestras siguen funcionando en su enlace, QR y NFC, pero no aparecen listados.
- Perfil de Gianluigi: una línea con lo que hace (con enlaces) y un "Sobre mí" más corto que incluye el precio de las tarjetas. Los botones no cambian.

## GIANHX — Production V1.19

- Perfil de Gianluigi: "Guardar contacto" usa ahora `/p/gianluigi-hernandez.vcf?v=3`. Se sirve como `text/vcard`, sin caché y con un nombre de archivo nuevo, para que el teléfono nunca abra una descarga vieja. Incluye nombre, GIANHX, CEO y fundador, +503 6221 7476, gianluigi.ghx@gmail.com, gianhx.com, el perfil digital y la foto. En Android, el botón abre el formulario de Contactos con los datos ya llenos y, si el teléfono no lo admite, descarga la tarjeta. El archivo antiguo `/portfolio/gianluigi-hernandez.vcf` se conserva actualizado para los enlaces viejos.

## GIANHX — Production V1.20

- Perfil de Gianluigi: se quitó el precio del "Sobre mí". El perfil no muestra precios de ningún servicio; los precios viven solo en `/servicios`.

## GIANHX — Production V1.21

- Sitio en inglés completo, equivalente al español. Inicio `/en`, Servicios `/en/services`, Proyectos `/en/projects`, Perfiles `/en/profiles`, Sobre mí `/en/about`, Contacto `/en/contact`, Pedir tarjeta `/en/request-profile`, Gian `/en/gian` y el perfil del fundador `/en/p/gianluigi-hernandez` (con tarjeta de contacto en inglés). Todas las direcciones en español siguen iguales; los perfiles de clientes no cambian.
- Selector ES/EN en el menú, en el pie de página y en el perfil del fundador, más enlaces `hreflang` para Google. La guía de Gian responde en el idioma de la página.
- Una sola plantilla por página para los dos idiomas (`src/views/`), para que cada cambio futuro quede sincronizado. Los servicios y proyectos del CMS se traducen en `src/i18n/content-en.ts`, sin tocar el CMS. Los formularios en inglés envían los mismos valores al mismo formulario de Wix.
- Nueva regla en `AGENTS.md`: cada versión del sitio y del perfil se hace en español e inglés, y cada actualización se respalda en GitHub.
