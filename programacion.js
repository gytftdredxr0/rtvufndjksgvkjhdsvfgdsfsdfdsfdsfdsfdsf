/* ==========================================================================
   PROGRAMACIÓN DEL CANAL
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas tocar.
   No hace falta que entiendas el resto del código.
   ========================================================================== */


/* --------------------------------------------------------------------------
   1) AJUSTES DEL CANAL
   Aquí va la mosca DEL CANAL (el logo que sale siempre, en todos los programas).
   -------------------------------------------------------------------------- */

const CANAL = {

  // Nombre que aparece en la pantalla de entrada.
  nombre: "RTVU",

  // Mosca del CANAL: se ve durante toda la emisión.
  // Sube la imagen (png con fondo transparente) a la carpeta "moscas".
  // Si no quieres mosca de canal, deja las comillas vacías: ""
  moscaCanal: "moscas/RTVU_A_monograma.png",

  // Dónde se coloca cada mosca. Opciones válidas:
  // "arriba-izquierda"  "arriba-derecha"  "abajo-izquierda"  "abajo-derecha"
  posicionMoscaCanal: "abajo-derecha",
  posicionMoscaPrograma: "arriba-izquierda",

  // Tamaño de las moscas, en porcentaje del ancho de la pantalla.
  tamanoMoscaCanal: 7,
  tamanoMoscaPrograma: 7,

  // Vídeo que se emite cuando no toca ningún programa (se repite en bucle).
  // Si lo dejas vacío "", sale una carta de ajuste con la hora.
  videoRelleno: "",

  // Mostrar el título del programa unos segundos al empezar.
  mostrarTitulo: true,

};


/* --------------------------------------------------------------------------
   2) LA PARRILLA
   Un bloque = un programa.

   Para añadir un programa: copia el bloque de ejemplo entero
   (desde "COPIAR DESDE AQUÍ" hasta "HASTA AQUÍ"), pégalo debajo
   y cambia la hora, el día, el mes, el año y el vídeo.

   Reglas:
   - hora    -> "20:00" (24 horas, siempre entre comillas)
   - dia/mes/anio -> números, sin comillas. mes: 1 = enero, 12 = diciembre
   - video   -> la ruta del archivo que has subido, entre comillas
   - titulo  -> opcional, se puede borrar la línea entera
   - mosca   -> opcional, la mosca DE ESTE PROGRAMA. Se puede borrar la línea.
   - El orden en la lista da igual: se ordena solo por fecha y hora.
   -------------------------------------------------------------------------- */

const PROGRAMACION = [


  // ▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼ COPIAR DESDE AQUÍ ▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼
  {
    hora: "20:00",
    dia: 12,
    mes: 7,
    anio: 2026,

    video: "videos/ejemplo.mp4",

    titulo: "Nombre del programa",
    mosca: "moscas/programa.png",
  },
  // ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ HASTA AQUÍ ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲


  // Ejemplo de un segundo programa, sin mosca propia y sin título:
  {
    hora: "22:30",
    dia: 12,
    mes: 7,
    anio: 2026,

    video: "videos/pelicula.mp4",
  },


];
