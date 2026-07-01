// US07 - T26
// como usuario administrador quiero indicar una imagen al dar de alta un producto.

const portadasPorCategoria = {
    fantasia:  ["img/portadas/fantasia/frieren-tomo1.jpg",  "img/portadas/fantasia/lector-omnisciente-vol1.jpg",  "img/portadas/fantasia/trono-de-cristal.jpg",  "img/portadas/fantasia/una-corte-de-rosas-y-espinas.jpg"],

    romance:   ["img/portadas/romance-y-drama/akatsuki-no-yona-tomo1.jpg",   "img/portadas/romance-y-drama/wotakoi-tomo1.jpg",   "img/portadas/romance-y-drama/despues-de-ti.jpg",   "img/portadas/romance-y-drama/culpa-mia.jpg"],

    misterio:  ["img/portadas/misterio-y-suspenso/ajin-tomo1.jpg",  "img/portadas/misterio-y-suspenso/tokyo-ghoul-tomo1.jpg",  "img/portadas/misterio-y-suspenso/bestia.jpg",  "img/portadas/misterio-y-suspenso/monstruo.jpg"],

    accion:    ["img/portadas/accion-y-aventura/jujutsu-kaisen-0.jpg",    "img/portadas/accion-y-aventura/solo-leveling-vol3.jpg",    "img/portadas/accion-y-aventura/divergente.jpg",    "img/portadas/accion-y-aventura/the-maze-runner.jpg"],

    comedia:   ["img/portadas/comedia-y-vida-cotidiana/tamon-bside-tomo1.jpg",   "img/portadas/comedia-y-vida-cotidiana/sakamoto-days-vol1.jpg",   "img/portadas/comedia-y-vida-cotidiana/casado-con-mi-secretaria.jpg",   "img/portadas/comedia-y-vida-cotidiana/rojo-blanco-sangre-azul.jpg"],

    deportes:  ["img/portadas/deportes/blue-lock-tomo19.jpg",  "img/portadas/deportes/blue-lock-tomo20.jpg",  "img/portadas/deportes/blue-lock-tomo38.jpg",  "img/portadas/deportes/haikyuu-tomo34.jpg",   "img/portadas/deportes/prueba-producto.png"]
};

const NOMBRES_CATEGORIA = {
    fantasia: "Fantasía",
    romance: "Romance y Drama",
    misterio: "Misterio y Suspenso",
    accion: "Acción y Aventura",
    comedia: "Comedia y Vida Cotidiana",
    deportes: "Deportes"
};


// US07 - T26
// Muestra las portadas disponibles según la categoría elegida en el formulario de alta de producto.
// portadaActual permite mantener marcada la portada ya elegida al editar un producto existente.

function mostrarPortadasDeCategoria(categoria, portadaActual) {
    const contenedorPortadas = document.getElementById("contenedor-portadas");
    const placeholder = document.getElementById("portadas-placeholder");
    contenedorPortadas.innerHTML = "";

    const portadasDeCategoria = portadasPorCategoria[categoria];

    if (!portadasDeCategoria) {
        if (placeholder) placeholder.style.display = "block";
        contenedorPortadas.innerHTML = `<p class="alta_subtitulo">No hay portadas para esta categoría.</p>`;
        return;
    }

    if (placeholder) placeholder.style.display = "none";

    for (let i = 0; i < portadasDeCategoria.length; i++) {
        const rutaImagen = portadasDeCategoria[i];
        const estaSeleccionada = rutaImagen === portadaActual;

        const cardPortada = document.createElement("label");
        cardPortada.classList.add("alta_portada_opcion");
        cardPortada.innerHTML = `
            <input type="radio" name="portada" value="${rutaImagen}" class="d-none" ${estaSeleccionada ? "checked" : ""} />
            <img src="${rutaImagen}" alt="Portada ${i + 1}" />
            <span class="alta_portada_check"><i class="bi bi-check-lg"></i></span>`;

        contenedorPortadas.appendChild(cardPortada);
    }

    actualizarVistaPrevia();
}


// cuando cambia la categoría cambian las portadas disponibles.
const selectorCategoria = document.getElementById("categoria");
if (selectorCategoria) {
    selectorCategoria.addEventListener("change", function() {
        mostrarPortadasDeCategoria(this.value);
        actualizarVistaPrevia();
    });
}


// US07 — Guardar / editar / eliminar producto en localStorage

const PRODUCTOS_STORAGE_KEY = 'productos';

function obtenerProductosGuardados() {
    const productosGuardados = localStorage.getItem(PRODUCTOS_STORAGE_KEY);

    if (productosGuardados) {
        return JSON.parse(productosGuardados);
    }

    return [];
}

function guardarProductosEnStorage(productos) {
    localStorage.setItem(PRODUCTOS_STORAGE_KEY, JSON.stringify(productos));
}

// Lee el parámetro ?id= de la URL para saber si estamos editando un producto existente.
function obtenerIdDeUrl() {
    const parametros = new URLSearchParams(window.location.search);
    const idTexto = parametros.get("id");

    if (!idTexto) {
        return null;
    }

    return parseInt(idTexto, 10);
}

function buscarProductoPorId(productos, id) {
    for (let i = 0; i < productos.length; i += 1) {
        if (productos[i].id === id) {
            return productos[i];
        }
    }

    return null;
}

function generarNuevoId() {
    return Date.now();
}


// Validación por campo. re

function limpiarErrores(idCampo) {
    if (idCampo) {
        const campo = document.getElementById(idCampo);
        if (campo) {
            campo.classList.remove("inputError", "inputExito");
        }

        const idError = "error" + idCampo.replace(/^./, function(c) { return c.toUpperCase(); });
        const error = document.getElementById(idError);
        if (error) error.innerHTML = "";
    } else {
        const campos = document.querySelectorAll(".alta_input, .alta_select");
        for (let i = 0; i < campos.length; i += 1) {
            campos[i].classList.remove("inputError", "inputExito");
        }

        const errores = document.querySelectorAll(".mensajeError");
        for (let i = 0; i < errores.length; i += 1) {
            errores[i].innerHTML = "";
        }
    }
}

function marcarCampo(idCampo, idError, mensajeError) {
    const campo = document.getElementById(idCampo);
    const error = document.getElementById(idError);

    if (!campo) return;

    if (mensajeError) {
        campo.classList.remove("inputExito");
        campo.classList.add("inputError");
        if (error) error.innerHTML = mensajeError;
    } else {
        campo.classList.remove("inputError");
        campo.classList.add("inputExito");
        if (error) error.innerHTML = "";
    }
}

// Cada validador devuelve el mensaje de error, o null si el campo es válido.

function validarTitulo() {
    const titulo = document.getElementById("titulo").value.trim();

    if (validator.isEmpty(titulo)) return "El título no puede estar vacío."; //validator, isEmpty - verifica que el título no esté vacío
    if (!validator.isLength(titulo, { min: 2 })) return "El título debe tener al menos 2 caracteres."; //validator, isLength -verifica longitud mínima
    return null;
}

function validarAutor() {
    const autor = document.getElementById("autor").value.trim();
    if (validator.isEmpty(autor)) return "El autor no puede estar vacío.";
    if (!validator.isLength(autor, { min: 2 })) return "El autor debe tener al menos 2 caracteres."; 
    return null;
}

function validarCategoria() {
    const categoria = document.getElementById("categoria").value;
    if (categoria === "") return "Selecciona una categoría.";
    return null;
}


function validarPrecio() {
    const inputPrecio = document.getElementById("precio");
    const precio = Number(inputPrecio.value);

    if (validator.isEmpty(inputPrecio.value)) return "El precio no puede estar vacío."; 
    if (!validator.isNumeric(inputPrecio.value) || precio < 0) return "Ingresa un precio válido."; 
    return null;
}

function validarStock() {
    const inputStock = document.getElementById("stock");
    const stock = Number(inputStock.value);

    if (validator.isEmpty(inputStock.value)) return "El stock no puede estar vacío."; 
    if (!validator.isNumeric(inputStock.value) || stock < 0) return "Ingresa un stock válido."; //validator, isNumeric - verifica que el stock sea un número
    return null;
}

function validarPortada() {
    const portadaSeleccionada = document.querySelector('input[name="portada"]:checked');
    if (!portadaSeleccionada) return "Selecciona una portada para el libro.";
    return null;
}

function validarDescripcion() {
    const descripcion = document.getElementById("descripcion").value.trim();
    if (validator.isEmpty(descripcion)) return "La sinopsis no puede estar vacía.";
    if (!validator.isLength(descripcion, { min: 10 })) return "La sinopsis debe tener al menos 10 caracteres.";
    return null;
}

function validarCampoTitulo() {
    limpiarErrores("titulo");
    marcarCampo("titulo", "errorTitulo", validarTitulo());
}

function validarCampoAutor() {
    limpiarErrores("autor");
    marcarCampo("autor", "errorAutor", validarAutor());
}

function validarCampoCategoria() {
    limpiarErrores("categoria");
    marcarCampo("categoria", "errorCategoria", validarCategoria());
}

function validarCampoPrecio() {
    limpiarErrores("precio");
    marcarCampo("precio", "errorPrecio", validarPrecio());
}

function validarCampoStock() {
    limpiarErrores("stock");
    marcarCampo("stock", "errorStock", validarStock());
}

function validarCampoDescripcion() {
    limpiarErrores("descripcion");
    marcarCampo("descripcion", "errorDescripcion", validarDescripcion());
}

function validarCampoPortada() {
    const errorPortada = document.getElementById("errorPortada");
    const mensaje = validarPortada();
    if (errorPortada) errorPortada.innerHTML = mensaje || "";
}

// Valida todos los campos del formulario y marca cada uno individualmente.
// Devuelve true si todo es válido, false si hay algún error.
function validarFormulario() {
    const errores = {
        titulo:    validarTitulo(),
        autor:     validarAutor(),
        categoria: validarCategoria(),
        precio:    validarPrecio(),
        stock:     validarStock(),
        descripcion: validarDescripcion(),
        imagen:    validarPortada()
    };

    marcarCampo("titulo", "errorTitulo", errores.titulo);
    marcarCampo("autor", "errorAutor", errores.autor);
    marcarCampo("categoria", "errorCategoria", errores.categoria);
    marcarCampo("precio", "errorPrecio", errores.precio);
    marcarCampo("stock", "errorStock", errores.stock);
    marcarCampo("descripcion", "errorDescripcion", errores.descripcion);
    validarCampoPortada();

    return !errores.titulo && !errores.autor && !errores.categoria &&
           !errores.precio && !errores.stock && !errores.descripcion && !errores.imagen;
}

document.getElementById("titulo").addEventListener("blur", validarCampoTitulo);
document.getElementById("autor").addEventListener("blur", validarCampoAutor);
document.getElementById("categoria").addEventListener("blur", validarCampoCategoria);
document.getElementById("precio").addEventListener("blur", validarCampoPrecio);
document.getElementById("stock").addEventListener("blur", validarCampoStock);
document.getElementById("descripcion").addEventListener("blur", validarCampoDescripcion);

document.addEventListener("change", function (event) {
    if (event.target && event.target.name === "portada") {
        validarCampoPortada();
    }
});

function mostrarMensajeAlta(texto, tipo) {
    const contenedorMensaje = document.getElementById("altaMensaje");

    if (!contenedorMensaje) {
        alert(texto);
        return;
    }

    contenedorMensaje.textContent = texto;
    contenedorMensaje.classList.remove("d-none", "alert-danger", "alert-success");
    contenedorMensaje.classList.add(tipo === "danger" ? "alert-danger" : "alert-success");
}

// Lee los valores actuales del formulario.
function leerDatosDelFormulario() {
    const titulo = document.getElementById("titulo").value.trim();
    const autor = document.getElementById("autor").value.trim();
    const categoria = document.getElementById("categoria").value;
    const precio = parseInt(document.getElementById("precio").value, 10);
    const stock = parseInt(document.getElementById("stock").value, 10);
    const descripcion = document.getElementById("descripcion").value.trim();
    const portadaSeleccionada = document.querySelector('input[name="portada"]:checked');
    const imagen = portadaSeleccionada ? portadaSeleccionada.value : "";

    return { titulo, autor, categoria, precio, stock, descripcion, imagen };
}

// Guarda el producto nuevo o actualiza el existente, según corresponda. incluyendo la categoría.
function guardarProducto() {
    if (!validarFormulario()) {
        mostrarMensajeAlta("Revisá los campos marcados en rojo.", "danger");
        return;
    }

    const datos = leerDatosDelFormulario();
    const productos = obtenerProductosGuardados();
    const idEnEdicion = obtenerIdDeUrl();

    if (idEnEdicion !== null) {
        const productoExistente = buscarProductoPorId(productos, idEnEdicion);

        if (productoExistente) {
            productoExistente.titulo = datos.titulo;
            productoExistente.autor = datos.autor;
            productoExistente.categoria = datos.categoria;
            productoExistente.precio = datos.precio;
            productoExistente.stock = datos.stock;
            productoExistente.descripcion = datos.descripcion;
            productoExistente.imagen = datos.imagen;
        }
    } else {
        const nuevoProducto = {
            id: generarNuevoId(),
            titulo: datos.titulo,
            autor: datos.autor,
            categoria: datos.categoria,
            precio: datos.precio,
            stock: datos.stock,
            descripcion: datos.descripcion,
            imagen: datos.imagen
        };

        productos.push(nuevoProducto);
    }

    guardarProductosEnStorage(productos);
    mostrarMensajeAlta("Producto guardado correctamente.", "success");

    window.setTimeout(function () {
        window.location.href = "productos-admin.html";
    }, 900);
}

// Elimina el producto que se está editando.
function eliminarProductoActual() {
    const idEnEdicion = obtenerIdDeUrl();

    if (idEnEdicion === null) {
        return;
    }

    const confirmar = confirm("¿Seguro que quieres eliminar este producto?");

    if (!confirmar) {
        return;
    }

    const productos = obtenerProductosGuardados();
    const productosActualizados = [];

    for (let i = 0; i < productos.length; i += 1) {
        if (productos[i].id !== idEnEdicion) {
            productosActualizados.push(productos[i]);
        }
    }

    guardarProductosEnStorage(productosActualizados);
    mostrarMensajeAlta("Producto eliminado.", "success");

    window.setTimeout(function () {
        window.location.href = "productos-admin.html";
    }, 700);
}

// Si la URL trae ?id=, precarga el formulario con los datos del producto a editar.
function cargarProductoParaEditar() {
    const idEnEdicion = obtenerIdDeUrl();

    if (idEnEdicion === null) {
        return;
    }

    const productos = obtenerProductosGuardados();
    const producto = buscarProductoPorId(productos, idEnEdicion);

    if (!producto) {
        mostrarMensajeAlta("No se encontró el producto a editar.", "danger");
        return;
    }

    document.getElementById("titulo").value = producto.titulo;
    document.getElementById("autor").value = producto.autor;
    document.getElementById("categoria").value = producto.categoria;
    document.getElementById("precio").value = producto.precio;
    document.getElementById("stock").value = producto.stock;
    document.getElementById("descripcion").value = producto.descripcion || "";

    // US08 — T28: al precargar la categoría en modo edición, la marca como válida
    // para que no quede sin estado visual hasta que el usuario la toque.
    validarCampoCategoria();

    mostrarPortadasDeCategoria(producto.categoria, producto.imagen);

    const tituloPagina = document.getElementById("altaTitulo");
    const subtituloPagina = document.getElementById("altaSubtitulo");
    const botonEliminar = document.getElementById("btnEliminarProducto");

    if (tituloPagina) tituloPagina.textContent = "Editar producto";
    if (subtituloPagina) subtituloPagina.textContent = "Modificá los datos del libro y guardá los cambios.";
    if (botonEliminar) botonEliminar.classList.remove("d-none");

    actualizarVistaPrevia();
}


// Vista previa en vivo

function actualizarVistaPrevia() {
    const datos = leerDatosDelFormulario();

    const previaTitulo = document.querySelector(".alta_preview_titulo");
    const previaAutor = document.querySelector(".alta_preview_autor");
    const previaCategoria = document.querySelector(".alta_preview_categoria");
    const previaPrecio = document.querySelector(".alta_preview_precio");
    const previaImagen = document.getElementById("previaImagen");
    const previaIcono = document.getElementById("previaIcono");

    if (previaTitulo) previaTitulo.textContent = datos.titulo || "Título del libro";
    if (previaAutor) previaAutor.textContent = datos.autor || "Autor";
    if (previaCategoria) previaCategoria.textContent = NOMBRES_CATEGORIA[datos.categoria] || "Categoría";
    if (previaPrecio) previaPrecio.textContent = "$" + (Number(datos.precio) || 0).toLocaleString("es-AR");

    if (previaImagen && previaIcono) {
        if (datos.imagen) {
            previaImagen.src = datos.imagen;
            previaImagen.classList.remove("d-none");
            previaIcono.classList.add("d-none");
        } else {
            previaImagen.classList.add("d-none");
            previaIcono.classList.remove("d-none");
        }
    }
}

const camposVistaPrevia = ["titulo", "autor", "precio", "stock"];

for (let i = 0; i < camposVistaPrevia.length; i += 1) {
    const campo = document.getElementById(camposVistaPrevia[i]);

    if (campo) {
        campo.addEventListener("input", actualizarVistaPrevia);
    }
}

document.addEventListener("change", function (event) {
    if (event.target && event.target.name === "portada") {
        actualizarVistaPrevia();
    }
});


// Eventos de botones

const botonGuardar = document.getElementById("btnGuardarProducto");
if (botonGuardar) {
    botonGuardar.addEventListener("click", guardarProducto);
}

const botonEliminar = document.getElementById("btnEliminarProducto");
if (botonEliminar) {
    botonEliminar.addEventListener("click", eliminarProductoActual);
}

// US10. carga las categorías desde localStorage y las agrega al <select>.
function cargarCategoriasEnSelect() {
    const select     = document.getElementById("categoria");
    const categorias = JSON.parse(localStorage.getItem('categorias') || '[]');

    if (!select || categorias.length === 0) {
        return;
    }

    // conserva solo la opción placeholder y reemplaza el resto
    select.innerHTML = "<option value='' disabled selected>Seleccioná una categoría</option>";

    for (let i = 0; i < categorias.length; i++) {
        const opcion       = document.createElement("option");
        opcion.value       = categorias[i].id;
        opcion.textContent = categorias[i].nombre;
        select.appendChild(opcion);
    }
}

// Inicialización

window.addEventListener("load", function () {
    cargarCategoriasEnSelect();
    cargarProductoParaEditar();
});
