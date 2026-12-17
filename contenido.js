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
    5: { titulo: "Día 5", icono: "💌", mensaje: "Vale por un desayuno en la cama, el día que tú elijas.", foto: "fotos/vale1.jpg"  },
    6: { titulo: "Día 6", icono: "🍫", mensaje: "Lo que no te he dicho: te admiro muchisimo como mujer y la persona tan fuerte que has sido ~~porque pegas duro jajajaja~~, a pesar de haber pasado por momentos dificiles, sigues teniendo esa energía y alegría que te caracteriza." },
    7: { titulo: "Día 7", icono: "🕯️", mensaje: "Nuestro primer día de velitas juntos!!, vamos a hacer este día muy especial.  ;)" /*, video: "https://www.youtube.com/watch?v=..." */ },
    8: { titulo: "Día 8", icono: "🌙", mensaje: "**Un recuerdo...**", foto:    "fotos/foto1.jpg" },
    9: { titulo: "Día 9", icono: "🎟️", mensaje: "Vale con tu amor", foto: "fotos/vale2.jpg" },
    10: { titulo: "Día 10", icono: "🏛️", mensaje: "**Nuestra lista de lugares:** En este año que viene, aparte de ir a la playa fuera del país, vamos a ir a pueblear y a algún parque de atracciones, anótalo en tus planes, más información en el 2027 jajaja " },
    11: { titulo: "Día 11", icono: "🎶", mensaje: "Recuerdas nuestra playlist? hoy es un buen día para escucharla..", musica: "https://music.apple.com/co/playlist/honey/pl.u-GgA5klRUo1dvxGD?" },
    12: { titulo: "Día 12", icono: "❤️", mensaje: "Cosas que amo de ti (parte 2): Me encanta cuando te acuestas en mi pecho y ver como tus ojitos se iluminan cada vez que me dices te amo, me encanta que siempre me recibes con un abrazo al llegar a casa y que apesar que tengas mil cosas en la cabeza, siempre tienes espacio para tu hombre." },
    13: { titulo: "Día 13", icono: "😂", mensaje: "Un chiste interno: -hacerte repetir alguna palabra extraña y luego responder 'chanfle' -el bullying a lsas gordas y a los negros, best thiung ever" },
    14: { titulo: "Día 14", icono: "💫", mensaje: "Hoy una carta: Amorcito, hoy quiero agradecerte por estar en mi vida, quiero que sepas que te admiro mucho y que literalmente todo mi corazón es para ti, quiero agradecerte tambíen por ser la mujer que camina a mi lado, que está dispuesta a librar batallas junto a mí, y lo más importante, que igual que yo quiere formar una hermosa familia y estar juntos hasta que seamos viejitos. Los amo muchoo!! (a ti, y a nuestros hermosos futuros hijos)  " },
    15: { titulo: "Día 15", icono: "💌", mensaje: "Vale por una noche sin celulares:", foto: "fotos/vale3.jpg" },
    16: { titulo: "Día 16", icono: "🖼️", mensaje: "Mi foto favorita de ti:" },
    17: { titulo: "Día 17", icono: "🤓", mensaje: "Lo que aprendí contigo: Muchas cosas, entre esas, aprendí a ser yo mismo y disfrutar cada día de mi vida, muchísimo más cuando tuy esetás a mi lado, aprendí que voy a ser tu superheroe y la persona que te proteja de ahora en adelante, y que cualquier cosa que te pase, un golpe, una lesión, una tistreza, me duele 20 mil veces más de lo que te duelte a ti" },
    18: { titulo: "Día 18", icono: "🎬", mensaje: "Un video:", video: "https://youtube.com/shorts/pGBthnhMXH8" },
    19: { titulo: "Día 19", icono: "📝", mensaje: "Pequeña tarea: 'Hoy te toca a ti: mándame una foto de algo que te haga pensar en mí.'" },
    20: { titulo: "Día 20", icono: "💌", mensaje: "Vale por un masaje o por 'ganas cualquier discusión de hoy'", foto: "fotos/vale4.jpg" },
    21: { titulo: "Día 21", icono: "⌚️", mensaje: "Si pudiera revivir un día contigo, sería el día que me escribieron para volver a embarcar, sin pensarlo escribiría que no, que prefiero estar junto a la mujer que amo y formar una familia a su lado." },
    22: { titulo: "Día 22", icono: "📸", mensaje: "Nuestro año en fotos:", video:"https://youtube.com/shorts/khmk1Hh52nA" },
    23: { titulo: "Día 23", icono: "✨", mensaje: "Promesas para el próximo año: en primer lugar, prometo reducir mis enojos (y principalmente entenderlos), prometo amarte cada día 10 veces más de lo que ya te amo, seguir siendo muy transparente contigo y que nuestra comunicación sea prácticamente telepática jajaja" },
    24: {
      titulo: "¡Feliz Nochebuena!",
      icono: "❤️",
      mensaje: `Tu carta más larga va aquí.

Puedes escribir todos los párrafos que quieras.`,
      // fotos: ["fotos/24a.jpg", "fotos/24b.jpg", "fotos/24c.jpg"],
    },
  },
};
