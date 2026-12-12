// =========================================================
// CATÁLOGO: dibuja las tarjetas, filtra, busca y abre el visor
// Usa la lista "productos" de productos.js
// y la función "linkWhatsapp" de script.js
// =========================================================

const contenedor = document.getElementById('catalogo');
const buscador = document.getElementById('buscador');
const botonesFiltro = document.querySelectorAll('.filtro');
const sinResultados = document.getElementById('sinResultados');

const nombresCategoria = {
    futbol: 'Fútbol',
    carteles: 'Cartelería',
    trofeos: 'Trofeos',
    pochocleras: 'Pochocleras',
    personalizados: 'Personalizados',
};

let categoriaActual = 'todos';
let productosVisibles = [];   // Los que se ven ahora (los usa el visor para las flechas)

// ---------------------------------------------------------
// 1. Dibujar las tarjetas
// ---------------------------------------------------------
function mostrarProductos() {
    const texto = buscador.value.toLowerCase().trim();

    // filter() se queda solo con los productos que cumplen las dos condiciones
    productosVisibles = productos.filter((p) => {
        const coincideCategoria = categoriaActual === 'todos' || p.categoria === categoriaActual;
        const coincideTexto = (p.nombre + ' ' + p.descripcion).toLowerCase().includes(texto);
        return coincideCategoria && coincideTexto;
    });

    // map() convierte cada producto en el HTML de su tarjeta, y join('') los une
    contenedor.innerHTML = productosVisibles.map((p, indice) => `
        <article class="item item-${p.categoria}" style="animation-delay: ${indice * 0.05}s">
            <div class="item-foto" data-indice="${indice}">
                <img src="img/productos/${p.imagen}" alt="${p.nombre}" loading="lazy">
                <span class="item-zoom">🔍 Ver</span>
                ${p.masFotos ? `<span class="item-cantidad-fotos">📷 ${p.masFotos.length + 1}</span>` : ''}
            </div>
            <div class="item-info">
                <span class="item-categoria">${nombresCategoria[p.categoria]}</span>
                <h3>${p.nombre}</h3>
                <p>${p.descripcion}</p>
                <a class="boton-whatsapp" target="_blank"
                   href="${linkWhatsapp('¡Hola Nexo 3D! Me interesa: ' + p.nombre)}">💬 Consultar</a>
            </div>
        </article>
    `).join('');

    sinResultados.style.display = productosVisibles.length === 0 ? 'block' : 'none';
}

// ---------------------------------------------------------
// 2. Botones de filtro
// ---------------------------------------------------------
function elegirCategoria(categoria) {
    categoriaActual = categoria;
    botonesFiltro.forEach((b) => {
        b.classList.toggle('activo', b.dataset.categoria === categoria);
    });
    mostrarProductos();
}

botonesFiltro.forEach((boton) => {
    // Le agrega la cantidad de productos al botón, por ejemplo "Trofeos (6)"
    const cat = boton.dataset.categoria;
    const cantidad = cat === 'todos'
        ? productos.length
        : productos.filter((p) => p.categoria === cat).length;
    boton.textContent += ` (${cantidad})`;

    boton.addEventListener('click', () => elegirCategoria(cat));
});

// ---------------------------------------------------------
// 3. Buscador: filtra mientras escribís
// ---------------------------------------------------------
buscador.addEventListener('input', () => {
    // Si había una categoría elegida, al buscar vuelve a "Todos" para buscar en todo el catálogo
    if (categoriaActual !== 'todos') {
        elegirCategoria('todos');
    } else {
        mostrarProductos();
    }
});

// ---------------------------------------------------------
// 4. Visor de fotos (lightbox)
// ---------------------------------------------------------
const visor = document.getElementById('visor');
const visorImagen = document.getElementById('visorImagen');
const visorNombre = document.getElementById('visorNombre');
const visorDescripcion = document.getElementById('visorDescripcion');
const visorWhatsapp = document.getElementById('visorWhatsapp');
const visorMiniaturas = document.getElementById('visorMiniaturas');
let indiceVisor = 0;

// Devuelve todas las fotos de un producto: la principal + las de "masFotos" (si tiene)
function fotosDe(producto) {
    return [producto.imagen, ...(producto.masFotos || [])];
}

// Cambia la foto grande y marca la miniatura elegida
function mostrarFoto(nombreFoto) {
    visorImagen.src = 'img/productos/' + nombreFoto;
    visorMiniaturas.querySelectorAll('img').forEach((mini) => {
        mini.classList.toggle('activa', mini.dataset.foto === nombreFoto);
    });
}

function abrirVisor(indice) {
    // El % hace que después del último vuelva al primero (y al revés)
    indiceVisor = (indice + productosVisibles.length) % productosVisibles.length;
    const p = productosVisibles[indiceVisor];
    const fotos = fotosDe(p);

    // Si tiene más de una foto, dibuja las miniaturas; si no, las deja vacías
    visorMiniaturas.innerHTML = fotos.length > 1
        ? fotos.map((f) => `<img src="img/productos/${f}" data-foto="${f}" alt="">`).join('')
        : '';

    mostrarFoto(fotos[0]);
    visorImagen.alt = p.nombre;
    visorNombre.textContent = p.nombre;
    visorDescripcion.textContent = p.descripcion;
    visorWhatsapp.href = linkWhatsapp('¡Hola Nexo 3D! Me interesa: ' + p.nombre);
    visor.classList.add('abierto');
    document.body.style.overflow = 'hidden';   // Que no se mueva la página de atrás
}

function cerrarVisor() {
    visor.classList.remove('abierto');
    document.body.style.overflow = '';
}

// Un solo "escuchador" en el contenedor sirve para todas las fotos
// (se llama "delegación de eventos")
contenedor.addEventListener('click', (evento) => {
    const foto = evento.target.closest('.item-foto');
    if (foto) abrirVisor(Number(foto.dataset.indice));
});

// Tocar una miniatura cambia la foto grande
visorMiniaturas.addEventListener('click', (evento) => {
    if (evento.target.dataset.foto) mostrarFoto(evento.target.dataset.foto);
});

document.getElementById('visorCerrar').addEventListener('click', cerrarVisor);
document.getElementById('visorAnterior').addEventListener('click', () => abrirVisor(indiceVisor - 1));
document.getElementById('visorSiguiente').addEventListener('click', () => abrirVisor(indiceVisor + 1));

// Cerrar tocando el fondo oscuro
visor.addEventListener('click', (evento) => {
    if (evento.target === visor) cerrarVisor();
});

// Teclado: flechas para pasar fotos y Escape para cerrar
document.addEventListener('keydown', (evento) => {
    if (!visor.classList.contains('abierto')) return;
    if (evento.key === 'Escape') cerrarVisor();
    if (evento.key === 'ArrowLeft') abrirVisor(indiceVisor - 1);
    if (evento.key === 'ArrowRight') abrirVisor(indiceVisor + 1);
});

// ---------------------------------------------------------
// 5. Arranque: si vienen de la portada con #trofeos, ya filtra por esa categoría
// ---------------------------------------------------------
const desdeLink = location.hash.replace('#', '');
elegirCategoria(nombresCategoria[desdeLink] ? desdeLink : 'todos');
