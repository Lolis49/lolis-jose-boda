# Lolis & Jose · Invitación de boda

Starter de una landing page de boda en React + TypeScript + Vite, inspirada en una estética de hacienda elegante, natural y romántica.

## 1. Instalar

```bash
npm install
```

## 2. Ejecutar

```bash
npm run dev
```

## 3. Invitados desde Excel y Firestore

Abre el administrador en `/?admin=rsvp` e inicia sesión con una cuenta que tenga un documento en `admins/{uid}`.

En **Base de invitados**:
1. Descarga la plantilla Excel o usa `invitados-iniciales.xlsx`, que conserva los 52 invitados de la lista anterior.
2. Completa la primera hoja con las columnas **Folio | Nombre | Adultos | Niños | Mesa**.
3. Selecciona el archivo `.xlsx`, revisa la vista previa y pulsa **Guardar invitados en la base de datos**.

Folio y Nombre son obligatorios. Adultos y Niños deben ser enteros entre 0 y 100, incluido cero. Mesa puede quedar vacía. Los folios se normalizan a mayúsculas y no pueden repetirse dentro del archivo. Para conservar ceros iniciales, usa formato de texto en Excel. No se admiten fórmulas. Límite: 5 MB y 10,000 invitados.

Cada invitado se guarda en `guests/{folio}` con nombre, adultos, niños y mesa. Las importaciones actualizan los folios existentes y agregan los nuevos; conservan los demás invitados y las confirmaciones RSVP. La importación se guarda por bloques de 200: si se interrumpe, se informa el avance y se puede repetir el archivo.

La invitación consulta Firestore con el folio del enlace, por ejemplo `/?folio=EEGA7775`. Ya no utiliza una lista estática en `src/data.ts`. Solo los administradores pueden listar o modificar invitados; el enlace con un folio conocido permite consultar esa invitación.

Antes de publicar esta versión, despliega las reglas y carga los invitados desde el administrador:

```bash
firebase deploy --only firestore:rules
```

Carga `invitados-iniciales.xlsx` para que los enlaces actuales sigan encontrando a sus invitados. El comando habitual `npm run deploy` publica únicamente hosting; las reglas se publican con el comando anterior.

## 4. Cambiar la boda

Edita `src/data.ts` para cambiar:
- nombres
- fecha
- venue
- horarios
- dress code
- mapa
- colores

## 5. Agregar fotografías

La versión inicial usa placeholders para que podamos definir primero el diseño. Después podemos sustituirlos por las fotografías reales.

## 6. RSVP

Las confirmaciones se guardan en Firestore en las colecciones `rsvps` y `rsvpStatus`. Las reglas validan los datos contra el invitado registrado e impiden modificar una respuesta enviada. Las importaciones de invitados no alteran las respuestas anteriores ni los pases ya emitidos.

## 7. Build para hosting

```bash
npm run build
```

El resultado queda en `dist/`.

## 8. Publicar en GitHub Pages

Cada cambio en `main` ejecuta el workflow de GitHub Actions y publica `dist/` en:

`https://lolis49.github.io/lolis-jose-boda/`

El sitio publicado es público e incluye los datos de invitados y folios configurados en `src/data.ts`.

## Administrar invitados

En la tabla de Base de invitados puedes buscar por folio, nombre, teléfono o mesa y recorrer todos los resultados en páginas de 25 filas. Editar permite cambiar nombre, teléfono, adultos, niños y mesa; el folio se conserva. Eliminar pide confirmación y elimina la invitación y el teléfono, conservando respuestas RSVP anteriores. Las respuestas y pases anteriores conservan sus datos originales al editar un invitado.

El teléfono es opcional y se guarda en guestContacts, accesible solo por administradores. También puedes agregar la columna opcional Teléfono al Excel; si no existe esa columna se conserva el teléfono guardado. Si existe y está vacía, se limpia el teléfono del folio correspondiente. Los números mexicanos de 10 dígitos se completan con 52; para otros países incluye la clave internacional.

Enviar invitación por WhatsApp abre el contacto y prepara el mensaje con el enlace personalizado por folio. Sin teléfono permite elegir contacto. El envío se realiza manualmente en WhatsApp. Copiar enlace copia la URL personalizada. Usa el administrador desde el dominio público al compartir invitaciones.

Publica manualmente el contenido completo de firestore.rules en la consola de Firebase antes de usar esta versión: incluye los permisos de guestContacts y la eliminación de guests. No necesitas desplegar reglas por terminal.

Verificación de enlaces, teléfonos e importación Excel: ejecuta `node verify-guests.mjs`.

Antes del primer despliegue, configura estas variables en **Settings → Secrets and variables → Actions → Variables** del repositorio. Sus valores están en Firebase Console → Project settings → General → Your apps → SDK setup and configuration:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

Son valores de configuración del cliente web y quedan visibles en el JavaScript publicado; protege el proyecto con Firebase Authentication y reglas de Firestore, no tratando esta configuración como contraseña.
