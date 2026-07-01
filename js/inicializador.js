const DATOS_INICIALES_CATEGORIAS = [
    { id: "fantasia", nombre: "Fantasía", carpeta: "fantasia" },
    { id: "romance", nombre: "Romance y Drama", carpeta: "romance-y-drama" },
    { id: "misterio", nombre: "Misterio y Suspenso", carpeta: "misterio-y-suspenso" },
    { id: "accion", nombre: "Acción y Aventura", carpeta: "accion-y-aventura" },
    { id: "comedia", nombre: "Comedia y Vida Cotidiana", carpeta: "comedia-y-vida-cotidiana" },
    { id: "deportes", nombre: "Deportes", carpeta: "deportes" }
];

const DATOS_INICIALES_PRODUCTOS = [    
    {
      id: 1,
      titulo: "Divergente",
      autor: "Veronica Roth",
      precio: 46500,
      stock: 5,
      categoria: "accion",
      imagen: "img/portadas/accion-y-aventura/divergente.jpg",
      descripcion:
        "En un futuro distópico, Beatrice debe elegir entre cinco facciones que definen su lugar en la sociedad. Su decisión la enfrentará a secretos que amenazan con destruir todo lo que conoce.",
    },
    {
      id: 2,
      titulo: "Jujutsu Kaisen 0",
      autor: "Gege Akutami",
      precio: 22000,
      stock: 8,
      categoria: "accion",
      imagen: "img/portadas/accion-y-aventura/jujutsu-kaisen-0.jpg",
      descripcion:
        "Yuta Okkotsu es perseguido por el espíritu maldito de su amiga de infancia. Para liberarse, deberá entrenar en la Escuela Técnica de Jujutsu y enfrentar maldiciones cada vez más poderosas.",
    },
    {
      id: 3,
      titulo: "Solo Leveling Vol. 3",
      autor: "Chugong / Dubu",
      precio: 22500,
      stock: 4,
      categoria: "accion",
      imagen: "img/portadas/accion-y-aventura/solo-leveling-vol3.jpg",
      descripcion:
        "Sung Jin-Woo continúa su ascenso como el cazador más débil convertido en el más temido, mientras los misterios del sistema que lo eligió se vuelven cada vez más oscuros.",
    },
    {
      id: 4,
      titulo: "The Maze Runner",
      autor: "James Dashner",
      precio: 27000,
      stock: 3,
      categoria: "accion",
      imagen: "img/portadas/accion-y-aventura/the-maze-runner.jpg",
      descripcion:
        "Thomas despierta sin memoria en el centro de un laberinto gigante junto a otros chicos. Juntos deberán descubrir cómo escapar antes de que las criaturas que lo habitan los atrapen.",
    },

    // comedia y vida cotidiana
    {
      id: 5,
      titulo: "Casado con mi Secretaria",
      autor: "Roxana Aguirre",
      precio: 38000,
      stock: 2,
      categoria: "comedia",
      imagen:
        "img/portadas/comedia-y-vida-cotidiana/casado-con-mi-secretaria.jpg",
      descripcion:
        "Un matrimonio por conveniencia entre un empresario implacable y su secretaria desata una historia llena de malentendidos, tensión y una atracción que ninguno de los dos esperaba.",
    },
    {
      id: 6,
      titulo: "Rojo, Blanco y Sangre Azul",
      autor: "Casey McQuiston",
      precio: 39000,
      stock: 6,
      categoria: "comedia",
      imagen:
        "img/portadas/comedia-y-vida-cotidiana/rojo-blanco-sangre-azul.jpg",
      descripcion:
        "El hijo de la presidenta de Estados Unidos y un príncipe británico deben fingir una amistad para evitar un escándalo diplomático, pero la rivalidad pronto se transforma en algo más.",
    },
    {
      id: 7,
      titulo: "Sakamoto Days Vol. 1",
      autor: "Yuto Suzuki",
      precio: 22000,
      stock: 10,
      categoria: "comedia",
      imagen: "img/portadas/comedia-y-vida-cotidiana/sakamoto-days-vol1.jpg",
      descripcion:
        "El asesino más letal del mundo se retira para abrir un almacén y formar una familia. Pero su pasado no piensa dejarlo tranquilo tan fácilmente.",
    },
    {
      id: 8,
      titulo: "Tamon's B-Side Tomo 1",
      autor: "Yuki Shiwasu",
      precio: 22000,
      stock: 5,
      categoria: "comedia",
      imagen: "img/portadas/comedia-y-vida-cotidiana/tamon-bside-tomo1.jpg",
      descripcion:
        "Una historia tierna y cotidiana sobre las pequeñas alegrías y torpezas de la vida diaria, contada con humor suave y mucho corazón.",
    },

    // deportes
    {
      id: 9,
      titulo: "Blue Lock Tomo 19",
      autor: "Kaneshiro / Nomura",
      precio: 22000,
      stock: 7,
      categoria: "deportes",
      imagen: "img/portadas/deportes/blue-lock-tomo19.jpg",
      descripcion:
        "Doscientos delanteros encerrados en un programa de entrenamiento extremo, con un solo objetivo: convertirse en el mejor delantero egoísta del mundo.",
    },
    {
      id: 10,
      titulo: "Blue Lock Tomo 20",
      autor: "Kaneshiro / Nomura",
      precio: 22000,
      stock: 4,
      categoria: "deportes",
      imagen: "img/portadas/deportes/blue-lock-tomo20.jpg",
      descripcion:
        "La competencia se intensifica y los lazos entre los jugadores se ponen a prueba, mientras todos pelean por un lugar en la selección.",
    },
    {
      id: 11,
      titulo: "Blue Lock Tomo 38",
      autor: "Kaneshiro / Nomura",
      precio: 24000,
      stock: 2,
      categoria: "deportes",
      imagen: "img/portadas/deportes/blue-lock-tomo38.jpg",
      descripcion:
        "El torneo llega a su recta final con jugadas cada vez más intensas, donde solo los más decididos podrán seguir avanzando.",
    },
    {
      id: 12,
      titulo: "Haikyuu!! Tomo 34",
      autor: "Haruichi Furudate",
      precio: 21000,
      stock: 3,
      categoria: "deportes",
      imagen: "img/portadas/deportes/haikyuu-tomo34.jpg",
      descripcion:
        "El equipo de voleibol de Karasuno se prepara para un partido decisivo que pondrá a prueba todo lo que aprendieron a lo largo de su camino.",
    },

    // Fantasia
    {
      id: 13,
      titulo: "Frieren Tomo 1",
      autor: "Yamada / Abe",
      precio: 22000,
      stock: 6,
      categoria: "fantasia",
      imagen: "img/portadas/fantasia/frieren-tomo1.jpg",
      descripcion:
        "Tras derrotar al Rey Demonio, la elfa maga Frieren emprende un viaje para reconectar con el mundo y honrar la memoria de los compañeros que ya no están.",
    },
    {
      id: 14,
      titulo: "Lector Omnisciente Vol. 1",
      autor: "Sing Shong / Sleepy-C",
      precio: 23000,
      stock: 3,
      categoria: "fantasia",
      imagen: "img/portadas/fantasia/lector-omnisciente-vol1.jpg",
      descripcion:
        "Un lector descubre que la novela web que sigue desde hace años se está volviendo realidad, y él es el único que conoce cómo termina la historia.",
    },
    {
      id: 15,
      titulo: "Trono de Cristal",
      autor: "Sarah J. Maas",
      precio: 48000,
      stock: 5,
      categoria: "fantasia",
      imagen: "img/portadas/fantasia/trono-de-cristal.jpg",
      descripcion:
        "Celaena Sardothien, una asesina entrenada, debe competir por su libertad convirtiéndose en la campeona del rey que una vez quiso destruirla.",
    },
    {
      id: 16,
      titulo: "Una Corte de Rosas y Espinas",
      autor: "Sarah J. Maas",
      precio: 52000,
      stock: 4,
      categoria: "fantasia",
      imagen: "img/portadas/fantasia/una-corte-de-rosas-y-espinas.jpg",
      descripcion:
        "Feyre es arrastrada a un reino mágico tras matar a un lobo en el bosque, y allí descubrirá secretos que pondrán en juego su vida y la de todo su mundo.",
    },

    // Misterio y suspenso
    {
      id: 17,
      titulo: "Ajin Tomo 1",
      autor: "Gamon Sakurai",
      precio: 22000,
      stock: 4,
      categoria: "misterio",
      imagen: "img/portadas/misterio-y-suspenso/ajin-tomo1.jpg",
      descripcion:
        "Kei descubre que es un Ajin, un ser inmortal perseguido por el gobierno para experimentar con él. Ahora debe huir mientras decide en quién confiar.",
    },
    {
      id: 18,
      titulo: "Bestia",
      autor: "Sam León",
      precio: 30000,
      stock: 5,
      categoria: "misterio",
      imagen: "img/portadas/misterio-y-suspenso/bestia.jpg",
      descripcion:
        "Una historia oscura e inquietante sobre los límites entre lo humano y lo monstruoso, narrada con un estilo visual crudo y perturbador.",
    },
    {
      id: 19,
      titulo: "Monstruo",
      autor: "Sam León",
      precio: 30000,
      stock: 3,
      categoria: "misterio",
      imagen: "img/portadas/misterio-y-suspenso/monstruo.jpg",
      descripcion:
        "Una obra de suspenso psicológico que explora el horror que puede esconderse detrás de lo cotidiano.",
    },
    {
      id: 20,
      titulo: "Tokyo Ghoul Tomo 1",
      autor: "Sui Ishida",
      precio: 22000,
      stock: 7,
      categoria: "misterio",
      imagen: "img/portadas/misterio-y-suspenso/tokyo-ghoul-tomo1.jpg",
      descripcion:
        "Tras un encuentro fatal con un ghoul, Kaneki se convierte en un híbrido entre humano y devorador de carne humana, atrapado entre dos mundos que se odian.",
    },

    // Romance y drama
    {
      id: 21,
      titulo: "Akatsuki no Yona Tomo 1",
      autor: "Mizuho Kusanagi",
      precio: 22000,
      stock: 0,
      categoria: "romance",
      imagen: "img/portadas/romance-y-drama/akatsuki-no-yona-tomo1.jpg",
      descripcion:
        "Yona, una princesa protegida, se ve forzada a huir de su reino tras una traición. En el camino deberá encontrar la fuerza para reclamar su lugar.",
    },
    {
      id: 22,
      titulo: "Culpa Mía",
      autor: "Mercedes Ron",
      precio: 23240,
      stock: 8,
      categoria: "romance",
      imagen: "img/portadas/romance-y-drama/culpa-mia.jpg",
      descripcion:
        "Noah y Nick son hermanastros obligados a convivir bajo el mismo techo. Lo que empieza como rivalidad se convierte en una atracción imposible de ignorar.",
    },
    {
      id: 23,
      titulo: "Después de Ti",
      autor: "Jojo Moyes",
      precio: 35000,
      stock: 5,
      categoria: "romance",
      imagen: "img/portadas/romance-y-drama/despues-de-ti.jpg",
      descripcion:
        "Louisa intenta reconstruir su vida tras una pérdida devastadora, hasta que un nuevo encuentro le muestra que todavía es posible volver a empezar.",
    },
    {
      id: 24,
      titulo: "Wotakoi Tomo 1",
      autor: "Fujita",
      precio: 22000,
      stock: 6,
      categoria: "romance",
      imagen: "img/portadas/romance-y-drama/wotakoi-tomo1.jpg",
      descripcion:
        "Dos otakus adultos deciden salir juntos para evitar los problemas de ocultar su afición a parejas que no la entienden. El amor entre frikis tiene sus propias reglas.",
    },
];

const DATOS_INICIALES_USUARIOS = [
    {
        usuario: "administrador",
        password: "administrador",
        nombre: "Administrador",
        rol: "admin",
        habilitado: true
    },
    {
        usuario: "usuario",
        password: "usuario",
        nombre: "Usuario",
        rol: "cliente",
        habilitado: true
    }
];

function limpiarCarritosGuardados() {
    const clavesParaEliminar = [];

    for (let i = 0; i < localStorage.length; i += 1) {
        const clave = localStorage.key(i);

        if (clave && clave.indexOf("solariCarrito") === 0) {
            clavesParaEliminar.push(clave);
        }
    }

    for (let i = 0; i < clavesParaEliminar.length; i += 1) {
        localStorage.removeItem(clavesParaEliminar[i]);
    }
}

function inicializarDatosIndispensables() {
    limpiarCarritosGuardados();
    localStorage.setItem("categorias", JSON.stringify(DATOS_INICIALES_CATEGORIAS));
    localStorage.setItem("productos", JSON.stringify(DATOS_INICIALES_PRODUCTOS));
    localStorage.setItem("solariUsuarios", JSON.stringify(DATOS_INICIALES_USUARIOS));
    localStorage.setItem("solariCarrito", JSON.stringify([]));
    localStorage.setItem("solariPedidos", JSON.stringify([]));
    localStorage.removeItem("solariSesionActiva");
}

function configurarBotonInicializacion() {
    const botonInicializar = document.getElementById("btnInicializarDatos");
    const mensajeInicializacion = document.getElementById("mensajeInicializacion");

    if (!botonInicializar) {
        return;
    }

    botonInicializar.addEventListener("click", function() {
        inicializarDatosIndispensables();

        if (mensajeInicializacion) {
            mensajeInicializacion.textContent = "Datos inicializados correctamente. Ya podés usar el catálogo, iniciar sesión y comprar.";
        }

        if (typeof actualizarNavegacionRol === "function") {
            actualizarNavegacionRol();
        }

        if (typeof actualizarNavegacionSesion === "function") {
            actualizarNavegacionSesion();
        }
    });
}

document.addEventListener("DOMContentLoaded", configurarBotonInicializacion);
