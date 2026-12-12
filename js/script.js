// =========================================================
// 0. WHATSAPP
// Número de Nexo 3D (3704 241684)
// Formato: 549 + código de área sin el 0 + número sin el 15
// Ejemplo Formosa: 0370 15 4123456  →  "5493704123456"
// =========================================================
const WHATSAPP_NUMERO = "5493704241684";

// Arma el link de WhatsApp con un mensaje ya escrito
function linkWhatsapp(mensaje) {
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}

// Instagram de Nexo 3D
const INSTAGRAM_LINK = "https://www.instagram.com/n.e.x.o.3d/";

document.querySelectorAll('.ig-link').forEach((link) => {
    link.href = INSTAGRAM_LINK;
});

// Completa todos los botones y links de WhatsApp de la página
document.querySelectorAll('.wa-flotante, .wa-link, .wa-flotante-barra').forEach((boton) => {
    boton.href = linkWhatsapp('¡Hola Nexo 3D! Quería hacer una consulta.');
});

// =========================================================
// 1. HEADER: cambia cuando bajás
// =========================================================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    // Si bajaste más de 50px, le pone la clase "scrolled"; si no, se la saca
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// =========================================================
// 2. APARECER AL BAJAR
// El IntersectionObserver "vigila" los elementos y avisa
// cuando entran en la pantalla
// =========================================================
const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');   // Lo hace aparecer
            observador.unobserve(entrada.target);       // Deja de vigilarlo (aparece una sola vez)
        }
    });
}, { threshold: 0.15 });  // Se activa cuando se ve el 15% del elemento

document.querySelectorAll('.reveal').forEach((elemento) => {
    observador.observe(elemento);
});

// =========================================================
// 3. LA N INTERACTIVA (solo existe en la portada)
// Gira siguiendo el mouse y baja más lento al hacer scroll
// =========================================================
const hero = document.getElementById('hero');
const heroLogo = document.getElementById('heroLogo');

// Si esta página no tiene la N (por ejemplo el catálogo), no hace nada
if (hero && heroLogo) {

    // --- Armar la N en 3D con capas ---
    // Copia la imagen de la N muchas veces y separa cada copia un poquito
    // hacia atrás (eje Z). Juntas forman un bloque con grosor, como una pieza impresa.
    const n3d = document.getElementById('n3d');
    const frente = n3d.querySelector('.n-frente');
    const CAPAS = 24;          // Cantidad de capas
    const SEPARACION = 1.5;    // Píxeles entre capa y capa (24 x 1.5 = 36px de grosor)

    for (let i = 0; i < CAPAS; i++) {
        // La capa 0 es la del fondo y la última es la de adelante
        const capa = i === CAPAS - 1 ? frente : frente.cloneNode();
        const z = (i - (CAPAS - 1) / 2) * SEPARACION;   // Centra el bloque en 0
        capa.style.transform = `translateZ(${z}px)`;
        capa.style.animationDelay = `${i * 0.06}s`;     // Aparecen una por una, de atrás para adelante

        if (capa !== frente) {
            capa.alt = '';                               // Las copias no se leen en voz alta
            // Las capas de atrás son más oscuras: así se ve el "costado" de la N
            capa.style.filter = `brightness(${0.25 + (i / CAPAS) * 0.45})`;
            n3d.insertBefore(capa, frente);
        }
    }

    let giroX = 0;
    let giroY = 0;

    function moverN() {
        const bajada = window.scrollY * 0.4;   // Efecto "parallax": se mueve más lento que la página
        heroLogo.style.transform =
            `translateY(${bajada}px) rotateX(${giroX}deg) rotateY(${giroY}deg)`;
    }

    hero.addEventListener('mousemove', (evento) => {
        const caja = hero.getBoundingClientRect();
        // Posición del mouse de -0.5 (izquierda/arriba) a 0.5 (derecha/abajo)
        const x = (evento.clientX - caja.left) / caja.width - 0.5;
        const y = (evento.clientY - caja.top) / caja.height - 0.5;
        giroY = x * 60;    // Máximo 30 grados para cada lado
        giroX = -y * 40;
        moverN();
    });

    hero.addEventListener('mouseleave', () => {
        giroX = 0;
        giroY = 0;
        moverN();
    });

    window.addEventListener('scroll', moverN);
}

// =========================================================
// 4. PORTADA: slogan que se escribe solo y cubitos flotando
// =========================================================
const slogan = document.getElementById('slogan');

if (slogan) {
    const texto = slogan.dataset.texto;
    slogan.textContent = '';                 // Lo vacía para escribirlo de a una letra
    let letra = 0;

    // Espera a que termine de "imprimirse" el título y arranca a escribir
    setTimeout(() => {
        slogan.classList.add('escribiendo');
        const escribir = setInterval(() => {
            slogan.textContent = texto.slice(0, letra + 1);
            letra++;
            if (letra === texto.length) {
                clearInterval(escribir);     // Cuando termina, deja de repetir
                slogan.classList.add('terminado');
            }
        }, 70);                              // Una letra cada 70 milisegundos
    }, 2700);
}

// Cubitos 3D: cada uno se arma con 6 caras, como un dado
const cubos = document.getElementById('cubos');

if (cubos) {
    const CANTIDAD_CUBOS = 9;
    const caras = ['frente', 'atras', 'derecha', 'izquierda', 'arriba', 'abajo'];

    for (let i = 0; i < CANTIDAD_CUBOS; i++) {
        const cubo = document.createElement('div');
        cubo.className = 'cubo';

        // Tamaño, posición y velocidad al azar para que no se vean todos iguales
        const tamanio = 18 + Math.random() * 34;            // Entre 18 y 52 píxeles
        cubo.style.setProperty('--tam', tamanio + 'px');    // Variable de CSS que usan las caras
        cubo.style.left = Math.random() * 95 + '%';
        cubo.style.top = 5 + Math.random() * 85 + '%';
        cubo.style.animationDuration = `${8 + Math.random() * 8}s, ${5 + Math.random() * 5}s`;
        cubo.style.animationDelay = `-${Math.random() * 8}s`;   // Negativo: arranca "a mitad de camino"

        caras.forEach((nombre) => {
            const cara = document.createElement('span');
            cara.className = 'cara cara-' + nombre;
            cubo.appendChild(cara);
        });

        cubos.appendChild(cubo);
    }
}

// =========================================================
// 5. BARRA INFERIOR (celular): marca la sección que estás mirando
// =========================================================
const itemsBarra = document.querySelectorAll('.barra-item[data-seccion]');

// Qué sección de la página corresponde a cada botón de la barra
const seccionesBarra = {
    inicio: document.getElementById('hero'),
    proceso: document.getElementById('como-trabajamos'),
    materiales: document.getElementById('materiales'),
};

// Solo en la portada (en el catálogo no existe "hero", y ahí queda marcado "Catálogo")
if (seccionesBarra.inicio) {
    function marcarBoton(nombre) {
        itemsBarra.forEach((item) => {
            item.classList.toggle('activo', item.dataset.seccion === nombre);
        });
    }

    // El observador avisa qué sección cruza la mitad de la pantalla
    const observadorBarra = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                const nombre = Object.keys(seccionesBarra)
                    .find((clave) => seccionesBarra[clave] === entrada.target);
                marcarBoton(nombre);
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px' });   // Una "línea" en el medio de la pantalla

    Object.values(seccionesBarra).forEach((seccion) => {
        if (seccion) observadorBarra.observe(seccion);
    });
}
