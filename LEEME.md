# Cómo usar el canal

## 1. Estructura del proyecto en Replit

```
index.html         <- la pantalla del canal (no la toques)
reproductor.js     <- el motor (no lo toques)
programacion.js    <- AQUÍ programas los vídeos
videos/            <- crea esta carpeta y sube aquí los .mp4
moscas/            <- crea esta carpeta y sube aquí los .png
```

Crea las carpetas `videos` y `moscas` desde el panel de archivos de Replit.

## 2. Añadir un programa

Abre `programacion.js`. Copia el bloque que está entre
`▼ COPIAR DESDE AQUÍ ▼` y `▲ HASTA AQUÍ ▲`, pégalo debajo y cambia:

```js
{
  hora: "20:00",       // hora de emisión, en formato 24 h
  dia: 12,             // día del mes
  mes: 7,              // 1 = enero ... 12 = diciembre
  anio: 2026,          // año

  video: "videos/mi-video.mp4",     // el vídeo que has subido

  titulo: "Mi programa",            // opcional, puedes borrar la línea
  mosca: "moscas/mi-programa.png",  // opcional, puedes borrar la línea
}
```

Guarda y pulsa Run. Ya está.

## 3. Las dos moscas

- **Mosca del canal**: se ve siempre. Se configura arriba del todo de
  `programacion.js`, en `CANAL.moscaCanal`.
- **Mosca del programa**: solo durante ese programa. Va dentro del bloque
  del programa, en `mosca`.

Puedes cambiar la esquina de cada una con `posicionMoscaCanal` y
`posicionMoscaPrograma`.

## 4. Reglas de la emisión

- Un programa empieza a su hora y termina cuando **empieza el siguiente**
  o cuando **se acaba el vídeo**, lo que ocurra antes.
- Si entras a mitad, el vídeo arranca por donde tocaría. Es una tele, no un
  reproductor: no puedes rebobinar.
- Cuando no toca nada, sale la carta de ajuste con la hora y el próximo
  programa. Si prefieres un vídeo en bucle, ponlo en `CANAL.videoRelleno`.
- La hora es la del dispositivo de quien mira. Si quieres que todo el mundo
  vea lo mismo a la vez, hay que fijar una zona horaria (dímelo y lo cambio).

## 5. Los vídeos

Tienen que ser `.mp4` (códec H.264). Sube el archivo a `videos/` o pon un
enlace directo que termine en `.mp4`. Los enlaces de YouTube **no funcionan**:
no se pueden sincronizar ni admiten moscas encima.

Replit tiene límite de espacio. Para vídeos largos, súbelos a un hosting
externo y pega la URL directa en `video:`.
