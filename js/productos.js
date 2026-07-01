const PRODUCTOS_STORAGE_KEY = "productos";

// datos de prueba - temporal. borrar
function cargarProductosDePrueba() {
  const listaProductos = [
    // accion y aventura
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

  localStorage.setItem(PRODUCTOS_STORAGE_KEY, JSON.stringify(listaProductos));
}
///

//  US01 — T03
// "Como usuario final quiero ver productos con imágenes, nombre, precio y stock." Lee los productos guardados en localStorage y los devuelve como array.
function obtenerProductosDeStorage() {
  const productosGuardados = localStorage.getItem(PRODUCTOS_STORAGE_KEY);
  if (productosGuardados) {
    return JSON.parse(productosGuardados);
  } else {
    return [];
  }
}

// US01 — T04
// "Como usuario final quiero ver el nivel de stock." Crea un badge de color según el nivel de stock del producto.
function crearBadgeDeStock(stock) {
  const etiquetaStock = document.createElement("span");
  etiquetaStock.classList.add("badge", "mb-2");

  if (stock === 0) {
    etiquetaStock.textContent = "Sin stock";
    etiquetaStock.classList.add("badge-sin-stock");
  } else if (stock <= 3) {
    etiquetaStock.textContent = "Sólo quedan " + stock + " unidades";
    etiquetaStock.classList.add("badge-ultimas");
  } else {
    etiquetaStock.textContent = "En stock";
    etiquetaStock.classList.add("badge-en-stock");
  }

  return etiquetaStock;
}

// US01 — T03
// "Como usuario final quiero ver productos con imágenes, nombre y precio." Crea la tarjeta visual de un producto con todos sus datos.

function crearTarjetaDeProducto(producto) {
  const columna = document.createElement("div");
  columna.classList.add("col");

  const badgeDeStock = crearBadgeDeStock(producto.stock);

  const botonComprar = document.createElement("button");
  botonComprar.classList.add(
    "btn",
    "productos_btn_comprar",
    "mt-auto",
    "w-100",
  );
  botonComprar.type = "button";

  if (producto.stock === 0) {
    botonComprar.textContent = "Sin stock";
    botonComprar.disabled = true;
  } else {
    botonComprar.textContent = "Agregar al carrito";
    botonComprar.id = "boton-producto-" + producto.id;
  }

  columna.innerHTML =
    "<div class='card h-100 shadow-sm border-0 productos_tarjeta'>" +
    "<img src='" +
    producto.imagen +
    "' alt='" +
    producto.titulo +
    "' class='card-img-top productos_tarjeta_portada' />" +
    "<div class='card-body d-flex flex-column' id='cuerpo-tarjeta-" +
    producto.id +
    "'>" +
    "<h5 class='card-title'>" +
    producto.titulo +
    "</h5>" +
    "<h6 class='card-author'>" +
    producto.autor +
    "</h6>" +
    "<p class='card-price mb-2'>$" +
    producto.precio.toLocaleString("es-AR") +
    "</p>" +
    "</div>" +
    "</div>";

  const cuerpoDeTarjeta = columna.querySelector(
    "#cuerpo-tarjeta-" + producto.id,
  );
  cuerpoDeTarjeta.insertBefore(badgeDeStock, cuerpoDeTarjeta.firstChild);
  cuerpoDeTarjeta.appendChild(botonComprar);

  //al hacer click en la tarjeta (no en el botón comprar) se abre el modal con la sinopsis

  const tarjetaCard = columna.querySelector(".productos_tarjeta");
  tarjetaCard.style.cursor = "pointer";
  tarjetaCard.addEventListener("click", function (event) {
    if (event.target.closest(".productos_btn_comprar")) {
      return;
    }
    mostrarModalProducto(producto);
  });

  return columna;
}

// Abre el modal de Bootstrap con la sinopsis del producto seleccionado.
function mostrarModalProducto(producto) {
  const modalElemento = document.getElementById("modalProducto");

  if (!modalElemento) {
    return;
  }

  modalElemento.querySelector("#modalProductoImagen").src = producto.imagen;
  modalElemento.querySelector("#modalProductoImagen").alt = producto.titulo;
  modalElemento.querySelector("#modalProductoTitulo").textContent =
    producto.titulo;
  modalElemento.querySelector("#modalProductoAutor").textContent =
    producto.autor;
  modalElemento.querySelector("#modalProductoPrecio").textContent =
    "$" + producto.precio.toLocaleString("es-AR");
  modalElemento.querySelector("#modalProductoDescripcion").textContent =
    producto.descripcion || "Sin descripción disponible.";

  const modalBootstrap = bootstrap.Modal.getOrCreateInstance(modalElemento);
  modalBootstrap.show();
}

function actualizarStockDeProducto(id, nuevoStock) {
  const productos = obtenerProductosDeStorage();

  for (let i = 0; i < productos.length; i += 1) {
    if (productos[i].id === id) {
      productos[i].stock = nuevoStock;
      break;
    }
  }

  localStorage.setItem(PRODUCTOS_STORAGE_KEY, JSON.stringify(productos));
}

// US07 — vista admin: tarjeta de producto con botón "Editar" en vez de "Comprar".
function crearTarjetaDeProductoAdmin(producto) {
  const columna = document.createElement("div");
  columna.classList.add("col");

  const badgeDeStock = crearBadgeDeStock(producto.stock);

  columna.innerHTML =
    "<div class='card h-100 shadow-sm border-0 productos_tarjeta'>" +
    "<img src='" +
    producto.imagen +
    "' alt='" +
    producto.titulo +
    "' class='card-img-top productos_tarjeta_portada' />" +
    "<div class='card-body d-flex flex-column' id='cuerpo-tarjeta-admin-" +
    producto.id +
    "'>" +
    "<h5 class='card-title'>" +
    producto.titulo +
    "</h5>" +
    "<h6 class='card-author'>" +
    producto.autor +
    "</h6>" +
    "<p class='card-price mb-2'>$" +
    producto.precio.toLocaleString("es-AR") +
    "</p>" +
    "<div class='mt-auto pt-2'>" +
    "<label class='productos_stock_label'>Stock</label>" +
    "<div class='productos_stock_wrap mb-2'>" +
    "<input type='number' class='form-control productos_stock_input' id='stock-" +
    producto.id +
    "' value='" +
    producto.stock +
    "' min='0' />" +
    "<button type='button' class='productos_stock_btn_confirmar' id='confirmar-stock-" +
    producto.id +
    "' title='Confirmar stock'><i class='bi bi-check-lg'></i></button>" +
    "</div>" +
    "<a href='alta-producto.html?id=" +
    producto.id +
    "' class='btn productos_btn_editar w-100' title='Editar producto'><i class='bi bi-pencil'></i></a>" +
    "</div>" +
    "</div>" +
    "</div>";

  const cuerpoDeTarjeta = columna.querySelector(
    "#cuerpo-tarjeta-admin-" + producto.id,
  );
  cuerpoDeTarjeta.insertBefore(badgeDeStock, cuerpoDeTarjeta.firstChild);

  const inputStock = columna.querySelector("#stock-" + producto.id);
  const botonConfirmar = columna.querySelector(
    "#confirmar-stock-" + producto.id,
  );

  botonConfirmar.addEventListener("click", function () {
    const nuevoStock = parseInt(inputStock.value, 10);
    actualizarStockDeProducto(producto.id, nuevoStock);

    const badgeActualizado = crearBadgeDeStock(nuevoStock);
    const badgeAnterior = cuerpoDeTarjeta.querySelector(".badge");
    cuerpoDeTarjeta.replaceChild(badgeActualizado, badgeAnterior);

    botonConfirmar.classList.add("productos_stock_btn_confirmar--guardado");
    window.setTimeout(function () {
      botonConfirmar.classList.remove(
        "productos_stock_btn_confirmar--guardado",
      );
    }, 1500);
  });

  return columna;
}

// US07 — vista admin: limpia el contenedor "productos-grid" y renderiza cada tarjeta con botón Editar.
function mostrarListaDeProductosAdmin(listaDeProductos) {
  const contenedorDeProductos = document.getElementById("productos-grid");

  if (!contenedorDeProductos) {
    return;
  }

  contenedorDeProductos.innerHTML = "";

  if (listaDeProductos.length === 0) {
    const sinProductos = document.getElementById("sinProductos");
    if (sinProductos) {
      sinProductos.style.display = "block";
    }
    renderizarPaginadoAdmin([]);
    return;
  }

  const sinProductos = document.getElementById("sinProductos");
  if (sinProductos) {
    sinProductos.style.display = "none";
  }

  const inicio = (paginaActualAdmin - 1) * PRODUCTOS_POR_PAGINA;
  const fin = inicio + PRODUCTOS_POR_PAGINA;
  const productosDePagina = listaDeProductos.slice(inicio, fin);

  for (let i = 0; i < productosDePagina.length; i++) {
    const tarjeta = crearTarjetaDeProductoAdmin(productosDePagina[i]);
    contenedorDeProductos.appendChild(tarjeta);
  }

  renderizarPaginadoAdmin(listaDeProductos);
}

let paginaActualAdmin = 1;
let paginaActual = 1;
const PRODUCTOS_POR_PAGINA = 8;
// US01 — T03
// "Como usuario final quiero ver productos en el catálogo." Limpia el contenedor y renderiza cada tarjeta en pantalla.

function mostrarListaDeProductos(listaDeProductos) {
  const contenedorDeProductos = document.getElementById("contenedor-productos");
  contenedorDeProductos.innerHTML = "";

  if (listaDeProductos.length === 0) {
    document.getElementById("sinProductos").style.display = "block";
    renderizarPaginado([]);
    return;
  }

  document.getElementById("sinProductos").style.display = "none";

  const inicio = (paginaActual - 1) * PRODUCTOS_POR_PAGINA;
  const fin = inicio + PRODUCTOS_POR_PAGINA;
  const productosDePagina = listaDeProductos.slice(inicio, fin);

  for (let i = 0; i < productosDePagina.length; i++) {
    const tarjeta = crearTarjetaDeProducto(productosDePagina[i]);
    contenedorDeProductos.appendChild(tarjeta);
  }

  renderizarPaginado(listaDeProductos);
}

// Renderiza los botones de paginado del catálogo público (usa "paginaActual")
function renderizarPaginado(listaDeProductos) {
  const contenedorPaginado = document.getElementById("paginado");

  if (!contenedorPaginado) {
    return;
  }

  contenedorPaginado.innerHTML = "";

  const totalPaginas = Math.ceil(
    listaDeProductos.length / PRODUCTOS_POR_PAGINA,
  );

  if (totalPaginas <= 1) {
    return;
  }

  for (let i = 1; i <= totalPaginas; i++) {
    const boton = document.createElement("button");
    boton.textContent = i;
    boton.classList.add("productos_paginado_btn");
    boton.setAttribute("data-pagina", i); // agrega un atributo data-pagina para identificar el número de página

    if (i === paginaActual) {
      boton.classList.add("active");
    }

    contenedorPaginado.appendChild(boton);
  }
}

// Listener de los botones de paginado
document.addEventListener("DOMContentLoaded", function () {
  const contenedorPaginado = document.getElementById("paginado");
  if (contenedorPaginado) {
    contenedorPaginado.addEventListener("click", function (event) {
      const boton = event.target.closest(".productos_paginado_btn");

      if (boton) {
        paginaActual = parseInt(boton.getAttribute("data-pagina"), 10);
        aplicarFiltrosActivos();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }
});

function renderizarPaginadoAdmin(listaDeProductos) {
  const contenedorPaginadoAdmin =
    document.getElementById("paginado-admin") ||
    document.getElementById("paginado");

  if (!contenedorPaginadoAdmin) {
    return;
  }

  contenedorPaginadoAdmin.innerHTML = "";

  const totalPaginas = Math.ceil(
    listaDeProductos.length / PRODUCTOS_POR_PAGINA,
  );

  if (totalPaginas <= 1) {
    return;
  }

  for (let i = 1; i <= totalPaginas; i++) {
    const boton = document.createElement("button");
    boton.textContent = i;
    boton.classList.add("productos_paginado_btn");
    boton.setAttribute("data-pagina", i);

    if (i === paginaActualAdmin) {
      boton.classList.add("active");
    }

    contenedorPaginadoAdmin.appendChild(boton);
  }
}

// Listener de los botones de paginado admin — se registra una sola vez (delegación de eventos).
document.addEventListener("DOMContentLoaded", function () {
  const contenedorPaginadoAdmin =
    document.getElementById("paginado-admin") ||
    document.getElementById("paginado");
  if (contenedorPaginadoAdmin) {
    contenedorPaginadoAdmin.addEventListener("click", function (event) {
      const boton = event.target.closest(".productos_paginado_btn");

      if (boton) {
        paginaActualAdmin = parseInt(boton.getAttribute("data-pagina"), 10);
        aplicarFiltrosActivos();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }
});

//  US02 — T07
// "Como usuario final quiero filtrar el catálogo por categoría." Guarda la categoría elegida y aplica los filtros.

let categoriaSeleccionada = "";

function filtrarPorCategoria(categoria) {
  categoriaSeleccionada = categoria;
  paginaActual = 1;
  paginaActualAdmin = 1;
  aplicarFiltrosActivos();
}

//US02 — T08
// "Como usuario final quiero filtrar el catálogo por nombre." Guarda el texto buscado y aplica los filtros.

let textoDeBusqueda = "";

function filtrarPorNombre(texto) {
  textoDeBusqueda = texto.toLowerCase();
  paginaActual = 1;
  paginaActualAdmin = 1;
  aplicarFiltrosActivos();
}

// US02 — filtro por precio mínimo y máximo.

let precioMinimo = 0;
let precioMaximo = 999999;

function filtrarPorPrecio(minimo, maximo) {
  precioMinimo = minimo || 0;
  precioMaximo = maximo || 999999;
  paginaActual = 1;
  paginaActualAdmin = 1;
  aplicarFiltrosActivos();
}

// US02 — ordenar la lista de productos ya filtrada.

let ordenSeleccionado = "az"; // por defecto, alfabético

function ordenarProductos(listaDeProductos) {
  const lista = [...listaDeProductos];

  if (ordenSeleccionado === "precio-desc") {
    lista.sort(function (a, b) {
      return b.precio - a.precio;
    });
  } else if (ordenSeleccionado === "precio-asc") {
    lista.sort(function (a, b) {
      return a.precio - b.precio;
    });
  } else if (ordenSeleccionado === "az") {
    lista.sort(function (a, b) {
      return a.titulo.localeCompare(b.titulo);
    });
  }

  return lista;
}

// US02 - T07,T08 Combina los filtros activos (categoría, nombre y precio) y aplica el orden elegido.
function aplicarFiltrosActivos() {
  const todosLosProductos = obtenerProductosDeStorage();
  const productosFiltrados = [];

  for (let i = 0; i < todosLosProductos.length; i++) {
    const producto = todosLosProductos[i];
    let coincide = true;

    // t07 filtro por categoría
    if (
      categoriaSeleccionada !== "" &&
      producto.categoria !== categoriaSeleccionada
    ) {
      coincide = false;
    }

    // t08 filtro por nombre o autor
    if (textoDeBusqueda !== "") {
      const estaEnTitulo = producto.titulo
        .toLowerCase()
        .includes(textoDeBusqueda);
      const estaEnAutor = producto.autor
        .toLowerCase()
        .includes(textoDeBusqueda);
      if (estaEnTitulo === false && estaEnAutor === false) {
        coincide = false;
      }
    }

    // filtro por precio
    if (producto.precio < precioMinimo || producto.precio > precioMaximo) {
      coincide = false;
    }

    if (coincide === true) {
      productosFiltrados.push(producto);
    }
  }

  const productosOrdenados = ordenarProductos(productosFiltrados);

  if (document.getElementById("productos-grid")) {
    mostrarListaDeProductosAdmin(productosOrdenados);
  } else {
    mostrarListaDeProductos(productosOrdenados);
  }
}

// US02 — T07 — botones de categoría (hay una copia en el offcanvas mobile y otra en el sidebar desktop).
const botonesDeCategoria = document.querySelectorAll(
  ".productos_categoria_item",
);
for (let i = 0; i < botonesDeCategoria.length; i++) {
  const boton = botonesDeCategoria[i];
  boton.addEventListener("click", function () {
    const categoria = boton.getAttribute("data-cat");

    for (let j = 0; j < botonesDeCategoria.length; j++) {
      if (botonesDeCategoria[j].getAttribute("data-cat") === categoria) {
        botonesDeCategoria[j].classList.add("active");
      } else {
        botonesDeCategoria[j].classList.remove("active");
      }
    }

    filtrarPorCategoria(categoria);
  });
}

// US02 — T08 — buscador (hay una copia en el offcanvas mobile y otra en el toolbar).
const inputsDeBusqueda = document.querySelectorAll(".productos_buscador_input");
for (let i = 0; i < inputsDeBusqueda.length; i++) {
  inputsDeBusqueda[i].addEventListener("input", function () {
    // sincroniza el valor entre ambas copias del buscador
    for (let j = 0; j < inputsDeBusqueda.length; j++) {
      inputsDeBusqueda[j].value = this.value;
    }
    filtrarPorNombre(this.value);
  });
}

// US02 — inputs de precio mínimo y máximo (también con copia mobile y desktop).
const inputsDePrecioMin = document.querySelectorAll(".productos_precio_min");
const inputsDePrecioMax = document.querySelectorAll(".productos_precio_max");

for (let i = 0; i < inputsDePrecioMin.length; i += 1) {
  inputsDePrecioMin[i].addEventListener("input", function () {
    for (let j = 0; j < inputsDePrecioMin.length; j += 1) {
      inputsDePrecioMin[j].value = this.value;
    }
  });
}

for (let i = 0; i < inputsDePrecioMax.length; i += 1) {
  inputsDePrecioMax[i].addEventListener("input", function () {
    for (let j = 0; j < inputsDePrecioMax.length; j += 1) {
      inputsDePrecioMax[j].value = this.value;
    }
  });
}

function leerYAplicarFiltroDePrecio() {
  const minimo = Number(inputsDePrecioMin[0] ? inputsDePrecioMin[0].value : 0);
  const maximo = Number(
    inputsDePrecioMax[0] ? inputsDePrecioMax[0].value : 999999,
  );
  filtrarPorPrecio(minimo, maximo);
}

// US02 — botón "Aplicar filtros" (toma el precio ingresado y lo aplica).
const botonesAplicarFiltros = document.querySelectorAll(
  ".productos_btn_aplicar",
);
for (let i = 0; i < botonesAplicarFiltros.length; i += 1) {
  botonesAplicarFiltros[i].addEventListener("click", function () {
    leerYAplicarFiltroDePrecio();
  });
}

// US02 - Limpiar filtros — hay un botón en mobile y otro en desktop.
const botonesLimpiarFiltros = document.querySelectorAll(
  ".productos_btn_limpiar",
);
for (let i = 0; i < botonesLimpiarFiltros.length; i += 1) {
  botonesLimpiarFiltros[i].addEventListener("click", function () {
    categoriaSeleccionada = "";
    textoDeBusqueda = "";
    precioMinimo = 0;
    precioMaximo = 999999;
    paginaActual = 1;
    paginaActualAdmin = 1;

    for (let j = 0; j < inputsDeBusqueda.length; j += 1) {
      inputsDeBusqueda[j].value = "";
    }
    for (let j = 0; j < inputsDePrecioMin.length; j += 1) {
      inputsDePrecioMin[j].value = 0;
    }
    for (let j = 0; j < inputsDePrecioMax.length; j += 1) {
      inputsDePrecioMax[j].value = 999999;
    }
    for (let j = 0; j < botonesDeCategoria.length; j += 1) {
      botonesDeCategoria[j].classList.remove("active");
    }

    aplicarFiltrosActivos();
  });
}

// US02 — Ordenar por (precio mayor a menor, menor a mayor, A-Z).
const opcionesDeOrden = document.querySelectorAll(
  ".productos_ordenar_menu .dropdown-item",
);
for (let i = 0; i < opcionesDeOrden.length; i += 1) {
  opcionesDeOrden[i].addEventListener("click", function (event) {
    event.preventDefault();
    ordenSeleccionado = this.getAttribute("data-orden");

    for (let j = 0; j < opcionesDeOrden.length; j += 1) {
      opcionesDeOrden[j].classList.remove("active");
    }
    this.classList.add("active");

    aplicarFiltrosActivos();
  });
}

// US10 — carga las categorías desde localStorage y renderiza los botones del sidebar y offcanvas.
const ICONOS_CATEGORIA = {
  fantasia: "bi-stars",
  romance: "bi-suit-heart",
  misterio: "bi-eye-slash",
  accion: "bi-lightning",
  comedia: "bi-emoji-laughing",
  deportes: "bi-trophy",
};

function cargarCategoríasEnSidebar() {
  const listas = document.querySelectorAll(".productos_categoria_lista");

  if (listas.length === 0) {
    return;
  }

  const categorias = JSON.parse(localStorage.getItem("categorias") || "[]");

  for (let l = 0; l < listas.length; l++) {
    listas[l].innerHTML = "";

    for (let i = 0; i < categorias.length; i++) {
      const cat = categorias[i];
      const icono = ICONOS_CATEGORIA[cat.id] || "bi-bookmark";

      const li = document.createElement("li");
      li.innerHTML =
        "<button class='productos_categoria_item' data-cat='" +
        cat.id +
        "'>" +
        "<i class='bi " +
        icono +
        "'></i> " +
        cat.nombre +
        "</button>";
      listas[l].appendChild(li);
    }
  }

  // re-enlaza los eventos de click en los nuevos botones
  const botones = document.querySelectorAll(".productos_categoria_item");
  for (let i = 0; i < botones.length; i++) {
    botones[i].addEventListener("click", function () {
      const categoria = this.getAttribute("data-cat");
      for (let j = 0; j < botones.length; j++) {
        if (botones[j].getAttribute("data-cat") === categoria) {
          botones[j].classList.add("active");
        } else {
          botones[j].classList.remove("active");
        }
      }
      filtrarPorCategoria(categoria);
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  if (obtenerProductosDeStorage().length === 0) {
    cargarProductosDePrueba();
  }

  // marca "a-z" como opción de orden activa por defecto
  const opcionAZ = document.querySelector(
    ".productos_ordenar_menu .dropdown-item[data-orden='az']",
  );
  if (opcionAZ) {
    opcionAZ.classList.add("active");
  }

  cargarCategoríasEnSidebar();

  aplicarFiltrosActivos();

  const params = new URLSearchParams(window.location.search);
  const categoriaURL = params.get("categoria");

  if (categoriaURL) {
    filtrarPorCategoria(categoriaURL);

    // marca el botón como activo (el de categoría correspondiente a la URL)
    const botones = document.querySelectorAll(".productos_categoria_item");
    for (let i = 0; i < botones.length; i++) {
      if (botones[i].getAttribute("data-cat") === categoriaURL) {
        botones[i].classList.add("active");
      }
    }
  }
});
