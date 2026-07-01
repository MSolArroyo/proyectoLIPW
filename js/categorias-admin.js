const CATEGORIAS_STORAGE_KEY = 'categorias';

// datos iniciales — se cargan la primera vez si no hay nada guardado.
const CATEGORIAS_INICIALES = [
    { id: "fantasia",  nombre: "Fantasía",                carpeta: "fantasia"               },
    { id: "romance",   nombre: "Romance y Drama",          carpeta: "romance-y-drama"        },
    { id: "misterio",  nombre: "Misterio y Suspenso",      carpeta: "misterio-y-suspenso"    },
    { id: "accion",    nombre: "Acción y Aventura",        carpeta: "accion-y-aventura"      },
    { id: "comedia",   nombre: "Comedia y Vida Cotidiana", carpeta: "comedia-y-vida-cotidiana"},
    { id: "deportes",  nombre: "Deportes",                 carpeta: "deportes"               }
];


// US10 — T36
// Lee las categorías guardadas en localStorage y las devuelve como array.
function obtenerCategoriasDeStorage() {
    const categoriasGuardadas = localStorage.getItem(CATEGORIAS_STORAGE_KEY);

    if (categoriasGuardadas) {
        return JSON.parse(categoriasGuardadas);
    }

    return [];
}

function guardarCategoriasEnStorage(categorias) {
    localStorage.setItem(CATEGORIAS_STORAGE_KEY, JSON.stringify(categorias));
}

// Carga las categorías iniciales si aún no hay ninguna guardada.
function cargarCategoriasIniciales() {
    guardarCategoriasEnStorage(CATEGORIAS_INICIALES);
}


// US10 — T37
// Crea un ítem de lista para una categoría con botón eliminar.
function crearItemDeCategoria(categoria) {
    const item = document.createElement("li");
    item.classList.add("categorias_item");
    item.id = "item-cat-" + categoria.id;

    item.innerHTML =
        "<div class='categorias_item_info'>" +
            "<span class='categorias_item_nombre'>" + categoria.nombre + "</span>" +
            "<span class='categorias_item_id'>" + categoria.id + "</span>" +
        "</div>" +
        "<button type='button' class='categorias_btn_eliminar' title='Eliminar categoría' id='eliminar-" + categoria.id + "'>" +
            "<i class='bi bi-trash'></i>" +
        "</button>";

    const botonEliminar = item.querySelector("#eliminar-" + categoria.id);
    botonEliminar.addEventListener("click", function() {
        eliminarCategoria(categoria.id);
    });

    return item;
}


// US10 — T37
// Limpia la lista y renderiza cada categoría guardada.
function mostrarListaDeCategorias(listaDeCategorias) {
    const lista       = document.getElementById("listaCategorias");
    const listaVacia  = document.getElementById("catListaVacia");

    if (!lista) {
        return;
    }

    lista.innerHTML = "";

    if (listaDeCategorias.length === 0) {
        if (listaVacia) listaVacia.classList.remove("d-none");
        return;
    }

    if (listaVacia) listaVacia.classList.add("d-none");

    for (let i = 0; i < listaDeCategorias.length; i++) {
        const item = crearItemDeCategoria(listaDeCategorias[i]);
        lista.appendChild(item);
    }
}


// US10 — T36
// Elimina una categoría por id y refresca la lista.
function eliminarCategoria(id) {
    const categorias          = obtenerCategoriasDeStorage();
    const categoriasFiltradas = [];

    for (let i = 0; i < categorias.length; i++) {
        if (categorias[i].id !== id) {
            categoriasFiltradas.push(categorias[i]);
        }
    }

    guardarCategoriasEnStorage(categoriasFiltradas);
    mostrarListaDeCategorias(categoriasFiltradas);
}


// US10 — T36
// Valida el campo nombre. Devuelve mensaje de error o cadena vacía si es válido.
function validarNombre() {
    const inputNombre = document.getElementById("catNombre");
    const errorNombre = document.getElementById("errorCatNombre");
    const valor       = inputNombre.value.trim();

    if (validator.isEmpty(valor)) { 
        inputNombre.classList.add("categorias_input_error");
        inputNombre.classList.remove("categorias_input_exito");
        errorNombre.textContent = "El nombre es obligatorio.";
        return false;
    }

    inputNombre.classList.remove("categorias_input_error");
    inputNombre.classList.add("categorias_input_exito");
    errorNombre.textContent = "";
    return true;
}

// US10 — T36
// Valida el campo id. Devuelve true si es válido.
function validarId() {
    const inputId = document.getElementById("catId");
    const errorId = document.getElementById("errorCatId");
    const valor   = inputId.value.trim();

    if (validator.isEmpty(valor)) { 
        inputId.classList.add("categorias_input_error");
        inputId.classList.remove("categorias_input_exito");
        errorId.textContent = "El ID es obligatorio.";
        return false;
    }

    const formatoValido = validator.matches(valor, /^[a-z0-9-]+$/); //validator, matches - solo permite minúsculas, números y guiones
    if (!formatoValido) {
        inputId.classList.add("categorias_input_error");
        inputId.classList.remove("categorias_input_exito");
        errorId.textContent = "Solo minúsculas, números y guiones.";
        return false;
    }

    const categorias  = obtenerCategoriasDeStorage();
    for (let i = 0; i < categorias.length; i++) {
        if (categorias[i].id === valor) {
            inputId.classList.add("categorias_input_error");
            inputId.classList.remove("categorias_input_exito");
            errorId.textContent = "Ya existe una categoría con ese ID.";
            return false;
        }
    }

    inputId.classList.remove("categorias_input_error");
    inputId.classList.add("categorias_input_exito");
    errorId.textContent = "";
    return true;
}

function validarFormularioCategoria() {
    const nombreValido = validarNombre();
    const idValido     = validarId();
    return nombreValido && idValido;
}


// US10 — T36
// Lee el formulario, guarda la nueva categoría y refresca la lista.
function guardarCategoria() {
    if (!validarFormularioCategoria()) {
        return;
    }

    const nombre   = document.getElementById("catNombre").value.trim();
    const id       = document.getElementById("catId").value.trim();
    const carpeta  = id;

    const nuevaCategoria = { id: id, nombre: nombre, carpeta: carpeta };

    const categorias = obtenerCategoriasDeStorage();
    categorias.push(nuevaCategoria);
    guardarCategoriasEnStorage(categorias);
    mostrarListaDeCategorias(categorias);

    document.getElementById("catNombre").value = "";
    document.getElementById("catId").value     = "";
    document.getElementById("catNombre").classList.remove("categorias_input_exito");
    document.getElementById("catId").classList.remove("categorias_input_exito");

    const mensaje = document.getElementById("catMensaje");
    mensaje.textContent = "Categoría agregada correctamente.";
    mensaje.classList.remove("d-none", "alert-danger");
    mensaje.classList.add("alert-success");

    window.setTimeout(function() {
        mensaje.classList.add("d-none");
    }, 2500);
}


// US10 — T35 — buscador de categorías.
const inputsBusquedaCat = document.querySelectorAll(".categorias_buscador_input");
for (let i = 0; i < inputsBusquedaCat.length; i++) {
    inputsBusquedaCat[i].addEventListener("input", function() {
        for (let j = 0; j < inputsBusquedaCat.length; j++) {
            inputsBusquedaCat[j].value = this.value;
        }
        filtrarCategoriasPorNombre(this.value);
    });
}

// US10 — T35
// Filtra las categorías por nombre según el texto ingresado en el buscador.
let textoDeBusquedaCat = "";

function filtrarCategoriasPorNombre(texto) {
    textoDeBusquedaCat = texto.toLowerCase();
    aplicarFiltrosDeCategorias();
}

function aplicarFiltrosDeCategorias() {
    const todasLasCategorias  = obtenerCategoriasDeStorage();
    const categoriasFiltradas = [];

    for (let i = 0; i < todasLasCategorias.length; i++) {
        const categoria = todasLasCategorias[i];
        const coincide  = categoria.nombre.toLowerCase().includes(textoDeBusquedaCat);

        if (coincide) {
            categoriasFiltradas.push(categoria);
        }
    }

    mostrarListaDeCategorias(categoriasFiltradas);
}


// Validación en tiempo real de los campos del formulario.
document.addEventListener("DOMContentLoaded", function() {
    if (obtenerCategoriasDeStorage().length === 0) {
        cargarCategoriasIniciales();
    }

    mostrarListaDeCategorias(obtenerCategoriasDeStorage());

    document.getElementById("catNombre").addEventListener("blur", validarNombre);
    document.getElementById("catId").addEventListener("blur", validarId);
    document.getElementById("btnGuardarCategoria").addEventListener("click", guardarCategoria);
});
