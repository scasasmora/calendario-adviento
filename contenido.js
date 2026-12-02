/* ============================================================
   CONTENIDO DEL CALENDARIO — este es el único archivo que
   necesitas editar.

   Cada día puede tener (todo es opcional, combina lo que quieras):
     titulo:  "Texto corto arriba"
     mensaje: `Texto largo. Puedes usar
               saltos de línea así, con comillas invertidas.`
     foto:    "fotos/01.jpg"                       (una foto)
     fotos:   ["fotos/24a.jpg", "fotos/24b.jpg"]   (varias, se deslizan)
     video:   "https://www.youtube.com/watch?v=XXXX"  (YouTube)
     musica:  "https://open.spotify.com/track/XXXX"   (Spotify: canción, playlist o álbum)
     enlace:  { texto: "Abrir", url: "https://..." }  (botón a cualquier link)
     icono:   "🎁"   (lo que se ve dentro de la puerta ya abierta)

   Las fotos van en la carpeta /fotos. Usa .jpg de menos de ~500 KB
   para que cargue rápido en el celular.
   ============================================================ */

window.CALENDARIO = {
  para: "Luna, la luz de mis ojos",            // aparece en el título
  de: "Shooonnn",            // aparece al final
  anio: 2026,
  zonaHoraria: "America/Bogota", // las puertas se abren a las 00:00 de esta zona

  // true = todas las puertas abiertas para que pruebes en el celular.
  // ¡Ponlo en false antes de mandarle el link!
  // (En tu computador, abriendo el archivo local, siempre se ven todas.)
  modoPrueba: false,

  dias: {
    1: {
      titulo: "Empieza la cuenta regresiva",
      icono: "✨",
      mensaje: `Durante **24 días** vas a encontrar aquí una sorpresa cada mañana.
      No hagas trampa abriendo antes de tiempo 😌 

      **La primera es simple:** te amo más de lo que sé decir.`},
    2: { titulo: "Día 2", icono: "☕", mensaje: "¿Te acuerdas de la primera vez que fuimos de compras? Yo todavía me acuerdo de cuando compramos el kit de princesas de trendy." },
    3: { titulo: "Día 3", icono: "🎶", mensaje: "Cada vez que suena pienso en ti...", musica: "https://open.spotify.com/track/7o1ct1kgBmvyZ33KRFKX8g?si=2458964a09044c13" },
    4: { titulo: "Día 4", icono: "✨", mensaje: "**Cosas que amo de ti:** Tu sonrisa, tu acento, tu forma de ser, *tu culotee*, los hoyitos de tus mejillas" },
    5: { titulo: "Día 5", icono: "💌", mensaje: "Vale por un desayuno en la cama, el día que tú elijas." },
    6: { titulo: "Día 6", icono: "🍫", mensaje: "Lo que no te he dicho: te admiro muchisimo como mujer y la persona tan fuerte que has sido ~~porque pegas duro jajajaja~~, a pesar de haber pasado por momentos dificiles, sigues teniendo esa energía y alegría que te caracteriza." },
    7: { titulo: "Día 7", icono: "🕯️", mensaje: "Nuestro primer día de velitas juntos!!, vamos a hacer este día muy especial.  ;)" /*, video: "https://www.youtube.com/watch?v=..." */ },
    8: { titulo: "Día 8", icono: "🌙", mensaje: "**Un recuerdo...**", foto:    "fotos/foto1.jpg" },
    9: { titulo: "Día 9", icono: "🎟️", mensaje: "Pronto…"},
    10: { titulo: "Día 10", icono: "🌹", mensaje: "Pronto…" },
    11: { titulo: "Día 11", icono: "🍷", mensaje: "Pronto…" },
    12: { titulo: "Día 12", icono: "🎄", mensaje: "Pronto…" },
    13: { titulo: "Día 13", icono: "🧦", mensaje: "Pronto…" },
    14: { titulo: "Día 14", icono: "💫", mensaje: "Pronto…" },
    15: { titulo: "Día 15", icono: "🍪", mensaje: "Pronto…" },
    16: { titulo: "Día 16", icono: "🕯️", mensaje: "Pronto…" },
    17: { titulo: "Día 17", icono: "🎁", mensaje: "Pronto…" },
    18: { titulo: "Día 18", icono: "❄️", mensaje: "Pronto…" },
    19: { titulo: "Día 19", icono: "🫶", mensaje: "Pronto…" },
    20: { titulo: "Día 20", icono: "🌟", mensaje: "Pronto…" },
    21: { titulo: "Día 21", icono: "🦌", mensaje: "Pronto…" },
    22: { titulo: "Día 22", icono: "🔔", mensaje: "Pronto…" },
    23: { titulo: "Día 23", icono: "🥂", mensaje: "Pronto…" },
    24: {
      titulo: "¡Feliz Nochebuena!",
      icono: "❤️",
      mensaje: `Tu carta más larga va aquí.

Puedes escribir todos los párrafos que quieras.`,
      // fotos: ["fotos/24a.jpg", "fotos/24b.jpg", "fotos/24c.jpg"],
    },
  },
};
