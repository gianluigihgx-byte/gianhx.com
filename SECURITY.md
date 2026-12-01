# Seguridad y privacidad

La lectura anónima se prueba con un token de visitante Wix sin sesión de miembro, además del caso sin token. El registro de evidencia lista nombres de campos y recuentos, sin valores de cuenta. El esquema genérico de Members/FullData y los resultados de consulta autorizada son señales distintas: valida siempre lo que una identidad real puede leer.

Wix Forms, tickets, historial y contenido privado requieren rol administrativo. Los datos de contacto publicados en `Profiles`, archivos públicos y redirecciones pertenecen a colecciones de lectura pública. Borradores sensibles y documentos de clientes se guardan en `GIANHXPrivateContent` o en un servicio privado autorizado. Ocultar una tarjeta o responder 404 en Astro no modifica el acceso directo a datos en un CMS público.

Las rutas `/r/{publicId}` solo admiten rutas internas con formatos previstos y sin componentes codificados. Usan 307 con `Cache-Control: no-store` para permitir cambios de destino. Cada alta debe verificar el destino real antes de entregar la pieza NFC. Las rutas históricas permanecen directas.

Conserva `.env*` fuera del código y los ZIP. Las operaciones de tickets utilizan privilegios administrativos explícitos y se ejecutan desde fuera del sitio público. Para ensayos de envío, separa el backend y verifica primero la configuración de notificaciones.
