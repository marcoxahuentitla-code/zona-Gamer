function filtrarTarjetas(categoria, boton) {
    const tarjetas = document.querySelectorAll('#grid-contenido .card-enlace');
    const botones = document.querySelectorAll('.btn-filtro');

    botones.forEach(btn => btn.classList.remove('activo'));
    if (boton) {
        boton.classList.add('activo');
    }

    tarjetas.forEach(tarjeta => {
        const cat = tarjeta.getAttribute('data-cat');
        if (categoria === 'todas' || cat === categoria) {
            tarjeta.style.display = 'block';
        } else {
            tarjeta.style.display = 'none';
        }
    });
}

function iniciarDestellosCayendo() {
    if (document.querySelector('.fondo-copos')) return;

    const contenedor = document.createElement('div');
    contenedor.className = 'fondo-copos';
    contenedor.setAttribute('aria-hidden', 'true');
    document.body.prepend(contenedor);

    const totalDestellos = 48;
    for (let i = 0; i < totalDestellos; i++) {
        const destello = document.createElement('span');
        if (i % 5 === 0) {
            destello.className = 'destello dorado';
        } else if (i % 3 === 0) {
            destello.className = 'destello rosa';
        } else {
            destello.className = 'destello';
        }

        const tamano = (Math.random() * 5 + 4).toFixed(1);
        const izquierda = (Math.random() * 100).toFixed(2);
        const duracion = (Math.random() * 8 + 6).toFixed(2);
        const retraso = (Math.random() * -14).toFixed(2);

        destello.style.width = `${tamano}px`;
        destello.style.height = `${tamano}px`;
        destello.style.left = `${izquierda}%`;
        destello.style.animationDuration = `${duracion}s`;
        destello.style.animationDelay = `${retraso}s`;

        contenedor.appendChild(destello);
    }
}

/* =========================================================
   EFECTOS DE SONIDO RETRO 8-BIT (WEB AUDIO API SIN ARCHIVOS EXTRA)
   ========================================================= */
let audioCtxGamer = null;

function obtenerAudioContext() {
    if (!audioCtxGamer) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
            audioCtxGamer = new AudioContextClass();
        }
    }
    if (audioCtxGamer && audioCtxGamer.state === 'suspended') {
        audioCtxGamer.resume();
    }
    return audioCtxGamer;
}

function tocarNota(ctx, freq, startTime, duration, type = 'square', volume = 0.16, freqEnd = null) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (freqEnd) {
        osc.frequency.exponentialRampToValueAtTime(freqEnd, startTime + duration);
    }

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
}

function reproducirSonidoGamer(tipo) {
    const ctx = obtenerAudioContext();
    if (!ctx) return 0;

    const ahora = ctx.currentTime;

    if (tipo === 'moneda') {
        // Cultura Gamer: Moneda clásica estilo Mario Bros (Si5 -> Mi6)
        tocarNota(ctx, 987.77, ahora, 0.09, 'square', 0.18);
        tocarNota(ctx, 1318.51, ahora + 0.09, 0.28, 'square', 0.18);
        return 360;
    }

    if (tipo === 'powerup') {
        // Clasificación ESRB: Arpegio rápido de Power-Up / Hongo
        const notas = [330, 392, 659, 523, 587, 784];
        notas.forEach((f, idx) => {
            tocarNota(ctx, f, ahora + idx * 0.055, 0.08, 'square', 0.15);
        });
        return 360;
    }

    if (tipo === 'boot') {
        // Tipos de Consolas: Encendido de consola retro (acorde ascendente brillante)
        tocarNota(ctx, 261.63, ahora, 0.14, 'triangle', 0.22);
        tocarNota(ctx, 329.63, ahora + 0.07, 0.16, 'triangle', 0.22);
        tocarNota(ctx, 392.00, ahora + 0.14, 0.18, 'triangle', 0.22);
        tocarNota(ctx, 523.25, ahora + 0.21, 0.26, 'sine', 0.22);
        return 420;
    }

    if (tipo === 'laser') {
        // Géneros de Videojuegos: Disparo láser / acción arcade
        tocarNota(ctx, 1100, ahora, 0.16, 'sawtooth', 0.15, 210);
        tocarNota(ctx, 880, ahora + 0.14, 0.16, 'sawtooth', 0.14, 180);
        return 320;
    }

    if (tipo === 'victory') {
        // Torneos y eSports: Fanfarria corta de victoria / nivel completado
        const fanfarria = [
            { f: 523.25, t: 0.00, d: 0.09 },
            { f: 659.25, t: 0.09, d: 0.09 },
            { f: 783.99, t: 0.18, d: 0.09 },
            { f: 1046.50, t: 0.27, d: 0.25 }
        ];
        fanfarria.forEach(n => {
            tocarNota(ctx, n.f, ahora + n.t, n.d, 'square', 0.16);
        });
        return 460;
    }

    return 0;
}

function iniciarSonidosTarjetas() {
    const tarjetasConSonido = document.querySelectorAll('[data-sonido]');
    if (!tarjetasConSonido.length) return;

    tarjetasConSonido.forEach(tarjeta => {
        tarjeta.addEventListener('click', function (e) {
            const tipoSonido = tarjeta.getAttribute('data-sonido');
            const destino = tarjeta.getAttribute('href');
            const duracionMs = reproducirSonidoGamer(tipoSonido);

            // Si es un enlace a otra página, espera unos milisegundos para que se escuche completo el sonido
            if (destino && !destino.startsWith('#') && !e.ctrlKey && !e.metaKey) {
                e.preventDefault();
                setTimeout(() => {
                    window.location.href = destino;
                }, Math.max(duracionMs, 340));
            }
        });
    });
}

function iniciarFormularioGamer() {
    const form = document.getElementById('form-gamer');
    const cajaRespuesta = document.getElementById('respuesta-formulario');
    if (!form || !cajaRespuesta) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('correo').value.trim();
        const plataforma = document.getElementById('plataforma').value;
        const genero = document.getElementById('genero').value;
        const mensaje = document.getElementById('mensaje').value.trim();
        const boletin = document.getElementById('boletin').checked;

        if (!nombre || !correo || !plataforma || !genero || !mensaje) {
            cajaRespuesta.className = 'respuesta-formulario error';
            cajaRespuesta.innerHTML = '<strong>Faltan datos por completar:</strong> Por favor llena todos los campos marcados con asterisco (*).';
            return;
        }

        const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
        if (!correoValido) {
            cajaRespuesta.className = 'respuesta-formulario error';
            cajaRespuesta.innerHTML = '<strong>Correo no válido:</strong> Ingresa una dirección de correo electrónico válida.';
            return;
        }

        reproducirSonidoGamer('moneda');
        cajaRespuesta.className = 'respuesta-formulario exito';
        cajaRespuesta.innerHTML = `
            <strong>¡Registro recibido, ${nombre}!</strong><br>
            Plataforma: <strong>${plataforma}</strong> · Género favorito: <strong>${genero}</strong>.<br>
            ${boletin ? 'Suscripción a novedades activada para <strong>' + correo + '</strong>.' : 'Registro enviado sin suscripción al boletín.'}
        `;
        form.reset();
    });

    form.addEventListener('reset', function () {
        cajaRespuesta.className = 'respuesta-formulario';
        cajaRespuesta.innerHTML = '';
    });
}

document.addEventListener('DOMContentLoaded', function () {
    iniciarDestellosCayendo();
    iniciarSonidosTarjetas();
    iniciarFormularioGamer();
});
