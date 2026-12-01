# GIANHX Design System

GIANHX es la marca y Gianluigi Hernández es el fundador. Gian es el gato naranja de ojos lima, lentes redondos y hocico crema. El portafolio utiliza la tipografía, las transiciones y los tokens existentes en `src/styles/portfolio.css`. El catálogo NFC, el stand del doctor y Armónico mantienen sus respectivas hojas de estilo.

Usa el color de señal y el lima como acentos. Mantén contraste, foco visible y el comportamiento con movimiento reducido. Cuando cambies un componente, revisa 390, 768 y 1440 píxeles. Conserva los logos y la jerarquía de cada cliente.

V1.1 conserva DM Sans, Space Grotesk, Manrope y Playfair Display con fuentes variables alojadas localmente y sus licencias OFL. La imagen de Gian usa candidatos AVIF con WebP de respaldo. El desplazamiento de la banda se pausa fuera del área visible.

## V1.3 · La señal

Una sola idea mueve la marca: una señal que se fija, como el toque de una tarjeta NFC.

- **Portada:** el titular "sintoniza" (los caracteres se resuelven de izquierda a derecha) y Gian emite ondas en lima, naranja y morado. La cuadrícula se ilumina bajo el cursor y el escenario se mueve en profundidad.
- **Todo el sitio** (`src/styles/motion.css`, `src/scripts/ghx-motion.ts`): titulares que aparecen palabra a palabra desde una máscara, transiciones entre páginas (View Transitions), cabecera que se oculta al bajar con línea de progreso, onda en cada toque, halo de cursor, luz que sigue al puntero en las tarjetas, botones magnéticos y grano fino.
- **Perfiles de clientes** (`src/components/ProfileSignal.astro`, `public/ghx/signal.*`): apertura con toque NFC en el color de cada cliente, coreografía de entrada sobre las partes propias de cada plantilla, halo en el retrato, destello en la acción principal y barra flotante con Compartir, QR (descarga SVG) y Guardar contacto. Cada cliente conserva su paleta, logo y contenido.
- Con "reducir movimiento" todo queda estático y legible. Ningún efecto cambia enlaces ni contenido.
