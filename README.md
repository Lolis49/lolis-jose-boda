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

## 3. Probar la personalización por folio

Abre:

`http://localhost:5173/?folio=LDJ024`

Folios de demo:
- LDJ024 → Familia García · 4 personas
- LDJ025 → Ana López · 2 personas
- LDJ026 → Carlos Pérez · 3 personas

Los datos están en `src/data.ts`.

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

El botón de RSVP actualmente funciona como demostración local. El siguiente paso puede ser conectarlo a Google Sheets, Forms, Supabase, Firebase o un pequeño backend para guardar confirmaciones.

## 7. Build para hosting

```bash
npm run build
```

El resultado queda en `dist/`.

## 8. Publicar en GitHub Pages

Cada cambio en `main` ejecuta el workflow de GitHub Actions y publica `dist/` en:

`https://lolis49.github.io/lolis-jose-boda/`

El sitio publicado es público e incluye los datos de invitados y folios configurados en `src/data.ts`.
