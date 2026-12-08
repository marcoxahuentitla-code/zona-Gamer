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
    iniciarFormularioGamer();
});
