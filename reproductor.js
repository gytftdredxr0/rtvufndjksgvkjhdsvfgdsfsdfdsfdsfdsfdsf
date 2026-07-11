/* ==========================================================================
   MOTOR DEL CANAL
   No hace falta tocar este archivo. Solo lee "programacion.js" y emite.

   Cómo funciona, en tres frases:
   1. Cada segundo mira la hora del dispositivo y busca qué programa toca.
   2. Un programa está en antena desde su hora de inicio hasta que empieza
      el siguiente (o hasta que el vídeo se acaba, lo que pase antes).
   3. Si entras a mitad, el vídeo salta al minuto que le tocaría. Como una tele.
   ========================================================================== */

const tv            = document.getElementById("tv");
const moscaCanal    = document.getElementById("mosca-canal");
const moscaPrograma = document.getElementById("mosca-programa");
const rotulo        = document.getElementById("rotulo");
const carta         = document.getElementById("carta");
const cartaProximo  = document.getElementById("carta-proximo");
const relojCarta    = document.getElementById("reloj-carta");
const relojEntrada  = document.getElementById("reloj-entrada");
const nombreCanal   = document.getElementById("nombre-canal");
const entrada       = document.getElementById("entrada");
const botonEntrar   = document.getElementById("entrar");

let enAntena   = null;   // programa que se está emitiendo ahora
let enRelleno  = false;  // true cuando no toca ningún programa
let temporizadorRotulo = null;

/* -------------------------------------------------------------------------
   Preparar la parrilla: convertir cada bloque en una fecha real y ordenar.
   ------------------------------------------------------------------------- */

const parrilla = PROGRAMACION
  .map(function (p) {
    const partes  = String(p.hora).split(":");
    const horas   = Number(partes[0]);
    const minutos = Number(partes[1] || 0);
    return Object.assign({}, p, {
      inicio: new Date(p.anio, p.mes - 1, p.dia, horas, minutos, 0),
      terminado: false,
    });
  })
  .sort(function (a, b) { return a.inicio - b.inicio; });

/* Devuelve el programa que debería estar en antena, o null. */
function programaEnAntena() {
  const ahora = Date.now();
  for (let i = parrilla.length - 1; i >= 0; i--) {
    if (parrilla[i].inicio.getTime() <= ahora) {
      const siguiente = parrilla[i + 1];
      if (siguiente && siguiente.inicio.getTime() <= ahora) return null;
      return parrilla[i];
    }
  }
  return null;
}

function proximoPrograma() {
  const ahora = Date.now();
  return parrilla.find(function (p) { return p.inicio.getTime() > ahora; }) || null;
}

/* -------------------------------------------------------------------------
   Emisión
   ------------------------------------------------------------------------- */

function emitir(programa) {
  enAntena  = programa;
  enRelleno = false;

  carta.hidden = true;
  tv.loop = false;
  tv.src  = programa.video;

  tv.onloadedmetadata = function () {
    const desfase = (Date.now() - programa.inicio.getTime()) / 1000;

    // El vídeo es más corto que el hueco: ya se ha terminado.
    if (desfase >= tv.duration) {
      programa.terminado = true;
      irARelleno();
      return;
    }

    tv.currentTime = desfase;
    tv.play().catch(function () { /* el navegador aún no deja sonido */ });
    ponerMoscaPrograma(programa);
    mostrarRotulo(programa);
  };

  tv.onerror = function () {
    console.error("No se encuentra el vídeo: " + programa.video);
    programa.terminado = true;
    irARelleno();
  };

  tv.onended = function () {
    if (enRelleno) return;          // el relleno va en bucle, no se acaba
    programa.terminado = true;
    irARelleno();
  };
}

function irARelleno() {
  enAntena  = null;
  enRelleno = true;

  ocultarMoscaPrograma();
  ocultarRotulo();

  if (CANAL.videoRelleno) {
    carta.hidden = true;
    tv.loop = true;
    if (tv.src.indexOf(CANAL.videoRelleno) === -1) tv.src = CANAL.videoRelleno;
    tv.play().catch(function () {});
  } else {
    tv.removeAttribute("src");
    tv.load();
    carta.hidden = false;
  }
}

/* Si el vídeo se ha desincronizado más de 2 segundos, lo recolocamos. */
function corregirDeriva(programa) {
  if (tv.readyState < 2 || tv.seeking) return;
  const esperado = (Date.now() - programa.inicio.getTime()) / 1000;
  if (Math.abs(tv.currentTime - esperado) > 2 && esperado < tv.duration) {
    tv.currentTime = esperado;
  }
}

/* -------------------------------------------------------------------------
   Moscas y rótulo
   ------------------------------------------------------------------------- */

function colocar(elemento, posicion, tamano) {
  elemento.className = "mosca " + (posicion || "arriba-derecha");
  elemento.style.width = (tamano || 7) + "%";
}

function ponerMoscaCanal() {
  if (!CANAL.moscaCanal) return;
  moscaCanal.src = CANAL.moscaCanal;
  colocar(moscaCanal, CANAL.posicionMoscaCanal, CANAL.tamanoMoscaCanal);
  moscaCanal.hidden = false;
  moscaCanal.onerror = function () { moscaCanal.hidden = true; };
}

function ponerMoscaPrograma(programa) {
  if (!programa.mosca) return ocultarMoscaPrograma();
  moscaPrograma.src = programa.mosca;
  colocar(moscaPrograma, CANAL.posicionMoscaPrograma, CANAL.tamanoMoscaPrograma);
  moscaPrograma.hidden = false;
  moscaPrograma.onerror = function () { moscaPrograma.hidden = true; };
}

function ocultarMoscaPrograma() { moscaPrograma.hidden = true; }

function mostrarRotulo(programa) {
  if (!CANAL.mostrarTitulo || !programa.titulo) return;
  // Solo si el programa acaba de empezar (menos de 30 segundos).
  if ((Date.now() - programa.inicio.getTime()) / 1000 > 30) return;

  rotulo.textContent = programa.titulo;
  rotulo.hidden = false;
  clearTimeout(temporizadorRotulo);
  temporizadorRotulo = setTimeout(ocultarRotulo, 8000);
}

function ocultarRotulo() { rotulo.hidden = true; }

/* -------------------------------------------------------------------------
   Reloj y carta de ajuste
   ------------------------------------------------------------------------- */

const dosCifras = function (n) { return String(n).padStart(2, "0"); };

function horaAhora() {
  const d = new Date();
  return dosCifras(d.getHours()) + ":" + dosCifras(d.getMinutes()) + ":" + dosCifras(d.getSeconds());
}

function actualizarCarta() {
  relojCarta.textContent   = horaAhora();
  relojEntrada.textContent = horaAhora();

  const siguiente = proximoPrograma();
  if (!siguiente) {
    cartaProximo.textContent = "No hay más programas en la parrilla.";
    return;
  }
  const f = siguiente.inicio;
  cartaProximo.textContent =
    "A continuación · " + (siguiente.titulo || "Programación") + " · " +
    siguiente.hora + " del " + dosCifras(f.getDate()) + "/" + dosCifras(f.getMonth() + 1) + "/" + f.getFullYear();
}

/* -------------------------------------------------------------------------
   Bucle principal: una vuelta por segundo
   ------------------------------------------------------------------------- */

function tick() {
  actualizarCarta();

  const toca = programaEnAntena();

  if (toca && !toca.terminado) {
    if (enAntena !== toca) emitir(toca);
    else if (!enRelleno)   corregirDeriva(toca);
  } else if (!enRelleno) {
    irARelleno();
  }
}

/* -------------------------------------------------------------------------
   Arranque. El navegador no deja emitir con sonido hasta que alguien
   pulsa algo: por eso existe la pantalla de entrada.
   ------------------------------------------------------------------------- */

nombreCanal.textContent = CANAL.nombre;
actualizarCarta();
setInterval(actualizarCarta, 1000);

botonEntrar.addEventListener("click", function () {
  entrada.hidden = true;
  tv.muted = false;
  ponerMoscaCanal();
  tick();
  setInterval(tick, 1000);
});
