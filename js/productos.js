// =========================================================
// LISTA DE PRODUCTOS DEL CATÁLOGO
// ---------------------------------------------------------
// Para AGREGAR un producto nuevo:
//   1. Copiá la foto a la carpeta img/productos (nombre sin espacios ni tildes)
//   2. Copiá una de las líneas de abajo, pegala y cambiá los datos
//
// Si un producto tiene MÁS DE UNA FOTO, agregale "masFotos" con la lista:
//   masFotos: ["Foto_2.jpg", "Foto_3.jpg"]
//
// categoria tiene que ser una de estas:
//   "futbol", "carteles", "trofeos", "pochocleras", "personalizados"
// =========================================================

const productos = [

    // ---------- FÚTBOL ----------
    { nombre: "Vaso Chopero 500 ml",           categoria: "futbol",  imagen: "Vaso_Chopero.jpg",          descripcion: "Impreso en alta definición, ideal para tus previas." },
    { nombre: "Vasos Choperos Paraguay y Olimpia", categoria: "futbol", imagen: "Vasos_Paraguay_Olimpia.jpg", descripcion: "Vasos choperos con el escudo de tu selección o tu club." },
    { nombre: "Porta Latas Campeón",            categoria: "futbol",  imagen: "Porta_Latas_Mundial.jpg",  descripcion: "Mantené tu bebida fría con el mejor diseño en 3D." },
    { nombre: "Porta Cromos - Caja FIFA",       categoria: "futbol",  imagen: "Caja_FIFA_2026.jpg",       descripcion: "Capacidad para 100 figuritas." },
    { nombre: "Copa del Mundo - Tamaño Real",   categoria: "futbol",  imagen: "Copa_del_Mundo.jpg",      descripcion: "Réplica impresa en alta definición." },

    // ---------- CARTELERÍA ----------
    { nombre: "Cartel Pet Shop",                categoria: "carteles", imagen: "Cartel_Pet_Shop.jpg",          descripcion: "Logo en relieve con acabado profesional para tu negocio." },
    { nombre: "Cartel Peluquería",              categoria: "carteles", imagen: "Cartel_Peluqueria.jpg",   descripcion: "Cartel 3D a todo color para tu local." },
    { nombre: "Cartel ML Motos",                categoria: "carteles", imagen: "Cartel_ML_Motos_2.jpg",   descripcion: "Cartel circular en 3D para una casa de repuestos.", masFotos: ["Cartel_ML_Motos_1.jpg"] },
    { nombre: "Cartel Aly Time Pilates",        categoria: "carteles", imagen: "Cartel_Aly_Time_2.jpg",  descripcion: "Cartel con logo en relieve para un estudio de pilates.", masFotos: ["Cartel_Aly_Time_1.jpg"] },
    { nombre: "Cartel JC Cotillón y Repostería", categoria: "carteles", imagen: "Cartel_JC_Cotillon.jpg", descripcion: "Cartel grande a varios colores con letras en relieve." },
    { nombre: "Letrero Virina Estudio de Belleza", categoria: "carteles", imagen: "Virina_Letrero.jpg",   descripcion: "Letras corpóreas para la pared de tu local.", masFotos: ["Virina_Letras.jpg"] },
    { nombre: "Cartel de Mostrador con QR",     categoria: "carteles", imagen: "Cartel_QR_Virina.jpg",    descripcion: "Cartel de mostrador con tu logo, redes y código QR." },
    { nombre: "Carteles para Baños",            categoria: "carteles", imagen: "Carteles_Banos.jpg",      descripcion: "Señalética en relieve para baños de damas y caballeros." },
    { nombre: "Logo Corporativo Sedema",        categoria: "carteles", imagen: "Logo_Sedema.jpg",         descripcion: "Logo en relieve con separadores para pared." },
    { nombre: "Carteles Colgantes con Barra de Aluminio", categoria: "carteles", imagen: "Cartel_Colgante_Atencion_2.jpg", descripcion: "Letras corpóreas montadas sobre barra de aluminio, para colgar del techo.", masFotos: ["Cartel_Colgante_Caja_2.jpg", "Cartel_Colgante_Atencion_1.jpg", "Cartel_Colgante_Caja_1.jpg"] },
    { nombre: "Letras Corpóreas",               categoria: "carteles", imagen: "Letras_Pisos.jpg",        descripcion: "Letras corpóreas en 3D para señalizar tu espacio." },
    { nombre: "Letras Corpóreas",               categoria: "carteles", imagen: "Letras_Sanitarios.jpg",   descripcion: "Letras corpóreas en 3D para señalizar tu espacio." },
    { nombre: "Letras Corpóreas",               categoria: "carteles", imagen: "Letras_Herramientas.jpg",  descripcion: "Letras corpóreas en 3D para señalizar tu espacio." },

    // ---------- TROFEOS Y MEDALLAS ----------
    { nombre: "Trofeos de Pádel",               categoria: "trofeos", imagen: "Trofeos_Padel.jpg",        descripcion: "Trofeos personalizados para competencias de pádel." },
    { nombre: "Trofeos de Pádel Dorados",       categoria: "trofeos", imagen: "Trofeos_Padel_Dorados.jpg",          descripcion: "Trofeos personalizados para competencias de pádel." },
    { nombre: "Trofeo Paleta de Pádel",         categoria: "trofeos", imagen: "Trofeo_Paleta_Padel.jpg",  descripcion: "Trofeo con forma de paleta para el primer puesto." },
    { nombre: "Medallas Torneo de la Amistad",  categoria: "trofeos", imagen: "Medallas_Torneo_Amistad.jpg", descripcion: "Medallas doradas y plateadas a varios colores, con cinta." },
    { nombre: "Medallas Doradas",               categoria: "trofeos", imagen: "Medallas_Doradas.jpg",      descripcion: "Medallas con cinta, personalizadas para tu evento." },
    { nombre: "Medallas Plateadas",             categoria: "trofeos", imagen: "Medallas_Plateadas.jpg",        descripcion: "Medallas con cinta, personalizadas para tu evento." },
    { nombre: "Medallas Personalizables",       categoria: "trofeos", imagen: "Medallas_Personalizables.jpg",     descripcion: "Medallas con el diseño que vos elijas." },

    // ---------- POCHOCLERAS ----------
    { nombre: "Pochoclera Spiderman Chica",     categoria: "pochocleras", imagen: "Pochoclera_Chica.jpg",    descripcion: "Pochoclera tamaño chico." },
    { nombre: "Pochoclera Spiderman Grande",    categoria: "pochocleras", imagen: "Pochoclera_Grande.jpg",   descripcion: "Pochoclera tamaño grande." },
    { nombre: "Pochoclera Máscara Spiderman",   categoria: "pochocleras", imagen: "Pochoclera_Mascara.jpg",   descripcion: "Pochoclera tamaño grande con forma de máscara." },
    { nombre: "Pochoclera Cabeza Spiderman",    categoria: "pochocleras", imagen: "Pochoclera_Cabeza.jpg",  descripcion: "Pochoclera tamaño grande con forma de cabeza." },

    // ---------- PERSONALIZADOS ----------
    { nombre: "Casco Iron Man",                 categoria: "personalizados", imagen: "Casco_Iron_Man.jpg",          descripcion: "Casco de Iron Man impreso en rojo y dorado." },
    { nombre: "Soporte de Joystick Spiderman",  categoria: "personalizados", imagen: "Soporte_Joystick_Spiderman.jpg", descripcion: "Mano de Spiderman que sostiene tu joystick." },
    { nombre: "Caballo de Troya",               categoria: "personalizados", imagen: "Caballo_de_Troya.jpg",        descripcion: "Figura decorativa con mucho nivel de detalle." },
    { nombre: "Modelo Anatómico de Pelvis",     categoria: "personalizados", imagen: "Modelo_Pelvis.jpg",           descripcion: "Réplica anatómica impresa en 3D." },
    { nombre: "Llaveros Personalizados",        categoria: "personalizados", imagen: "Llaveros_Personalizados.jpg",       descripcion: "Llaveros con tu logo o diseño, ideales para marcas y eventos." },
    { nombre: "Nombres en 3D",                  categoria: "personalizados", imagen: "Nombre_Fausto.jpg",                  descripcion: "Nombres en letra cursiva para decorar o regalar." },
    { nombre: "Lámpara Rosa",                   categoria: "personalizados", imagen: "Lampara_Rosa.jpg",     descripcion: "Lámpara impresa en 3D con luces LED." },
    { nombre: "Soporte para Celular",           categoria: "personalizados", imagen: "Soporte_Celular.jpg",         descripcion: "Soporte de escritorio impreso en 3D." },
    { nombre: "Cuadro Spiderman",               categoria: "personalizados", imagen: "Cuadro_Spiderman.jpg",      descripcion: "Cuadro tricolor. Tamaño 10 x 10 cm." },
    { nombre: "Cuadro Iron Man",                categoria: "personalizados", imagen: "Cuadro_Iron_Man.jpg",   descripcion: "Cuadro tricolor. Tamaño 10 x 10 cm." },
    { nombre: "Calabaza para Monedas",          categoria: "personalizados", imagen: "Calabaza_Monedas.jpg",        descripcion: "Alcancía con forma de calabaza. Tamaño 10 x 10 cm." },
    { nombre: "Caja Nexo 3D",                   categoria: "personalizados", imagen: "Caja_Nexo.jpg",               descripcion: "Caja personalizada con logo." },

];
