# Activar la administración RSVP

Acceso: abre la URL de la invitación con `?admin=rsvp` (por ejemplo, `http://localhost:5173/?admin=rsvp`). El panel permite consultar todas las respuestas, actualizar y descargar un CSV con acentos compatible con Excel. Cada fila es un folio/familia, no cada acompañante individual.

## Configuración obligatoria en Firebase

1. En Authentication > Sign-in method, habilita Email/Password.
2. En Authentication > Users, crea `lolis.ev49@gmail.com` con una contraseña propia. No guardes esa contraseña en el código. Copia el UID de esa cuenta.
3. En Firestore > Data, crea la colección `admins` y un documento cuyo ID sea exactamente ese UID. Añade un campo `enabled` booleano con valor `true`. La autorización depende de la existencia del documento; para revocar acceso elimina el documento desde la consola. No crees documentos para otras cuentas.
4. En Firestore > Rules, publica el contenido de `firestore.rules`. Revisa que no queden reglas globales anteriores que concedan acceso: los permisos de reglas coincidentes se suman. El archivo restringe la lectura de `rsvps` a administradores y deniega otras colecciones no declaradas; si usas otras colecciones necesitarás conservar sus reglas específicas.
5. Antes de publicar esta versión de la invitación, abre el panel local, inicia sesión y pulsa **Adaptar respuestas anteriores**. Espera el mensaje de éxito. Esta operación copia los registros antiguos a documentos identificados por folio y crea el estado público mínimo; no borra ni sobrescribe originales. Si hay duplicados antiguos de un folio, revisa esas respuestas en la consola antes de adaptar. La tabla y el CSV muestran una respuesta por folio.
6. Compila y publica la web con tu procedimiento habitual. Prueba un folio ya respondido y uno pendiente. Durante la transición, evita recibir respuestas con la versión antigua: sus consultas dejarán de funcionar cuando publiques las nuevas reglas.

Los invitados solo pueden leer la respuesta de un folio conocido en `rsvpStatus` (sin nombre, cantidades ni fecha). No pueden listar esa colección ni consultar los registros completos de `rsvps`. El envío guarda ambas partes de forma atómica e impide sobrescribir respuestas. Los nombres y capacidades de invitación que ya están en `src/data.ts` siguen formando parte del sitio público.

La sesión de administración dura en la pestaña y ofrece Cerrar sesión. No existe registro de administradores desde la web. Ocultar la dirección del panel no sustituye publicar las reglas.

## Comprobaciones de acceso antes de publicar

En el simulador de reglas de Firebase verifica: usuario sin sesión y otro UID no pueden leer/listar `rsvps`; tu UID con documento en `admins` sí puede; nadie puede crear su propio documento `admins` desde el cliente; un invitado puede leer `rsvpStatus/FOLIO`, pero no listar `rsvpStatus`. Prueba también enviar una respuesta nueva desde la invitación y que una segunda respuesta del mismo folio no la sobrescriba.

Documentación: https://firebase.google.com/docs/auth/web/password-auth y https://firebase.google.com/docs/firestore/security/rules-query

## Pases digitales PNG

En cada respuesta **Asiste**, pulsa **Generar pase**. Revisa la vista previa y pulsa **Descargar PNG**. Se genera un pase de 1080 × 1600 píxeles por folio con el nombre registrado, adultos, menores, fecha y lugar de recepción. Usa las fuentes, colores y ramas botánicas de la invitación; los datos del evento se toman de `src/data.ts`.

El QR contiene exactamente el folio, no una URL. Se genera en el navegador sin enviar los datos a un servicio de imágenes. No registra entradas ni valida por sí solo el acceso: al escanearlo se obtiene el folio para cotejarlo con la lista. Los pases usan las cantidades guardadas en la respuesta RSVP, no cambios posteriores de capacidad en la lista de invitados.
