# Calendario de Adviento 🎄

Una página sola, sin servidor, lista para GitHub Pages.

```
index.html     ← el calendario (no hace falta tocarlo)
contenido.js   ← AQUÍ escribes los 24 días
fotos/         ← aquí van tus fotos
```

## 1. Escribe el contenido
Abre `contenido.js` y llena cada día. Cada día puede tener título, mensaje, foto(s),
video de YouTube, canción/playlist de Spotify y un botón con link. Las instrucciones
están arriba del archivo.

## 2. Pruébalo
Abre `index.html` con doble clic en tu computador: en local todas las puertas se ven
abiertas para que revises todo.

Para probar en tu celular ya publicado, pon `modoPrueba: true`, revisa, y **vuelve a
ponerlo en `false`** antes de mandarle el link. Si quieres volver a ver la animación
del regalo inicial, borra los datos del sitio en el navegador.

## 3. Publícalo en GitHub Pages
1. Crea un repositorio nuevo en GitHub (por ejemplo `adviento`).
2. Sube estos archivos (botón **Add file → Upload files**, arrastra todo, **Commit**).
3. Ve a **Settings → Pages**, en *Source* elige **Deploy from a branch**,
   rama `main`, carpeta `/ (root)` y guarda.
4. En 1–2 minutos tu link queda en `https://TU-USUARIO.github.io/adviento/`.

Cada vez que edites `contenido.js` en GitHub, el cambio se publica solo en ~1 minuto.
Puedes ir llenando los días a medida que avanza diciembre.

## Bueno saber
- Las puertas se abren a las 00:00 en la zona horaria de `zonaHoraria`.
- Las puertas que él ya abrió quedan entreabiertas (se guardan en su navegador).
- En el celular puede usar **Compartir → Agregar a pantalla de inicio** y se ve como app.
- El bloqueo por fecha es en el navegador: alguien que sepa abrir el código fuente
  podría leer `contenido.js`. Para un regalo está bien; solo no pongas nada que no
  quieras que lea antes de tiempo, o súbelo el mismo día.
