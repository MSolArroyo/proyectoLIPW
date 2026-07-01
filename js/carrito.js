const CARRITO_STORAGE_KEY = 'solariCarrito';
const PEDIDOS_STORAGE_KEY = 'solariPedidos';

function obtenerClaveCarrito() {
	const usuarioSesion = obtenerUsuarioSesionCarrito();

	if (!usuarioSesion) {
		return null;
	}

	return CARRITO_STORAGE_KEY + '_' + usuarioSesion;
}

function obtenerPedidos() {
	const pedidosGuardados = localStorage.getItem(PEDIDOS_STORAGE_KEY);

	if (pedidosGuardados) {
		return JSON.parse(pedidosGuardados);
	}

	return [];
}

function guardarPedidos(pedidos) {
	localStorage.setItem(PEDIDOS_STORAGE_KEY, JSON.stringify(pedidos));
}

function obtenerCarrito() {
	const claveCarrito = obtenerClaveCarrito();
	let carritoGuardado = null;

	if (claveCarrito) {
		carritoGuardado = localStorage.getItem(claveCarrito);
	}

	if (carritoGuardado) {
		return JSON.parse(carritoGuardado);
	}

	return [];
}

function obtenerCantidadCarrito() {
	const carrito = obtenerCarrito();
	let cantidad = 0;

	for (let i = 0; i < carrito.length; i += 1) {
		cantidad += carrito[i].cantidad || 1;
	}

	return cantidad;
}

function actualizarIndicadorCarrito() {
	const contenedorCarrito = document.getElementById('carrito');
	const esCliente = obtenerRolSesion() === 'cliente';
	let enlaceCarrito = null;

	if (contenedorCarrito) {
		enlaceCarrito = contenedorCarrito.querySelector('a');
	}

	if (!contenedorCarrito || !enlaceCarrito) {
		return;
	}

	let indicador = contenedorCarrito.querySelector('.carrito-indicador');
	let cantidad = 0;

	if (esCliente) {
		cantidad = obtenerCantidadCarrito();
	}

	if (!indicador) {
		indicador = document.createElement('span');
		indicador.className = 'carrito-indicador';
		enlaceCarrito.appendChild(indicador);
	}

	if (cantidad <= 0) {
		indicador.style.display = 'none';
		indicador.textContent = '';
		return;
	}

	indicador.style.display = 'inline-flex';

	if (cantidad > 9) {
		indicador.textContent = '9+';
	} else {
		indicador.textContent = cantidad;
	}
}

function guardarCarrito(carrito) {
	const claveCarrito = obtenerClaveCarrito();

	if (!claveCarrito) {
		return;
	}

	localStorage.setItem(claveCarrito, JSON.stringify(carrito));

	if (typeof actualizarIndicadorCarrito === 'function') {
		actualizarIndicadorCarrito();
	}
}

function vaciarCarrito() {
	guardarCarrito([]);
}

function obtenerPrecioNumero(textoPrecio) {
	let precioLimpio = textoPrecio.replace('$', '');
	precioLimpio = precioLimpio.replace('.', '');
	precioLimpio = precioLimpio.replace('.', '');

	return parseInt(precioLimpio, 10);
}

function formatearPrecio(precio) {
	return '$' + precio.toLocaleString('es-AR');
}

function mostrarMensajeCompra(texto, tipo) {
	const mensaje = document.getElementById('mensajeCompra');

	if (!mensaje) {
		alert(texto);
		return;
	}

	mensaje.textContent = texto;
	mensaje.className = 'alert mt-3';
	mensaje.classList.add(tipo === 'danger' ? 'alert-danger' : 'alert-success');
}

function obtenerModalSesion() {
	const modalExistente = document.getElementById('modalSesionCarrito');

	if (modalExistente) {
		return modalExistente;
	}

	const modal = document.createElement('div');
	const dialogo = document.createElement('div');
	const contenido = document.createElement('div');
	const encabezado = document.createElement('div');
	const titulo = document.createElement('h5');
	const icono = document.createElement('i');
	const botonCerrar = document.createElement('button');
	const cuerpo = document.createElement('div');
	const texto = document.createElement('p');
	const footer = document.createElement('div');
	const enlaceLogin = document.createElement('a');
	const botonCancelar = document.createElement('button');

	modal.className = 'modal fade';
	modal.id = 'modalSesionCarrito';
	modal.tabIndex = -1;
	modal.setAttribute('aria-labelledby', 'modalSesionCarritoTitulo');
	modal.setAttribute('aria-hidden', 'true');

	dialogo.className = 'modal-dialog modal-dialog-centered';
	contenido.className = 'modal-content carrito-modal-contenido';
	encabezado.className = 'modal-header';
	titulo.className = 'modal-title carrito-modal-titulo';
	titulo.id = 'modalSesionCarritoTitulo';
	icono.className = 'bi bi-person-circle carrito-modal-icono';
	titulo.appendChild(icono);
	titulo.appendChild(document.createTextNode(' Iniciá sesión'));

	botonCerrar.type = 'button';
	botonCerrar.className = 'btn-close';
	botonCerrar.setAttribute('data-bs-dismiss', 'modal');
	botonCerrar.setAttribute('aria-label', 'Cerrar');

	cuerpo.className = 'modal-body';
	texto.className = 'carrito-modal-texto mb-0';
	texto.textContent = 'Iniciá sesión para añadir productos al carrito.';
	cuerpo.appendChild(texto);

	footer.className = 'modal-footer';
	enlaceLogin.href = 'login.html';
	enlaceLogin.className = 'btn btn-brand';
	enlaceLogin.textContent = 'Ir a login';

	botonCancelar.type = 'button';
	botonCancelar.className = 'btn btn-outline-brand';
	botonCancelar.setAttribute('data-bs-dismiss', 'modal');
	botonCancelar.textContent = 'Cerrar';

	footer.appendChild(enlaceLogin);
	footer.appendChild(botonCancelar);
	encabezado.appendChild(titulo);
	encabezado.appendChild(botonCerrar);
	contenido.appendChild(encabezado);
	contenido.appendChild(cuerpo);
	contenido.appendChild(footer);
	dialogo.appendChild(contenido);
	modal.appendChild(dialogo);

	document.body.appendChild(modal);
	return modal;
}

function mostrarModalSesionCarrito() {
	if (typeof bootstrap === 'undefined' || !document.body) {
		alert('Iniciá sesión para añadir productos al carrito.');
		return;
	}

	const modal = obtenerModalSesion();
	const instanciaModal = bootstrap.Modal.getOrCreateInstance(modal);
	instanciaModal.show();
}

function obtenerUsuarioSesionCarrito() {
	if (typeof obtenerSesionActiva === 'function') {
		return obtenerSesionActiva();
	}

	return null;
}

function usuarioPuedeComprar() {
	return obtenerUsuarioSesionCarrito() !== null;
}

function guardarPedidoConfirmado(carrito) {
	const pedidos = obtenerPedidos();
	const fechaPedido = new Date();
	const pedido = {
		id: 'PED-' + Date.now(),
		usuario: obtenerUsuarioSesionCarrito(),
		fecha: fechaPedido.toLocaleString('es-AR'),
		fechaISO: fechaPedido.toISOString(),
		productos: carrito,
		total: calcularSubtotal(carrito)
	};

	pedidos.push(pedido);
	guardarPedidos(pedidos);
}

function confirmarCompra() {
	if (!usuarioPuedeComprar()) {
		mostrarMensajeCompra('Iniciá sesión desde el ícono de usuario para finalizar la compra.', 'danger');
		return;
	}

	const carrito = obtenerCarrito();

	if (carrito.length === 0) {
		mostrarMensajeCompra('El carrito está vacío.', 'danger');
		return;
	}

	guardarPedidoConfirmado(carrito);
	vaciarCarrito();
	renderizarCarrito();
	mostrarMensajeCompra('Compra confirmada con éxito. Tu pedido fue guardado.', 'success');
}

function configurarConfirmacionCompra() {
	const botonConfirmarCompra = document.getElementById('btnConfirmarCompra');

	if (!botonConfirmarCompra) {
		return;
	}

	botonConfirmarCompra.addEventListener('click', confirmarCompra);
}

function obtenerProductoDeTarjeta(tarjeta) {
	const imagen = tarjeta.getElementsByTagName('img')[0];
	const titulos = tarjeta.getElementsByTagName('h5');
	const autores = tarjeta.getElementsByTagName('h6');
	const precios = tarjeta.getElementsByTagName('p');

	return {
		id: titulos[0].textContent,
		titulo: titulos[0].textContent,
		autor: autores[0].textContent,
		precio: obtenerPrecioNumero(precios[0].textContent),
		imagen: imagen.getAttribute('src'),
		cantidad: 1
	};
}


function mostrarModalProductoAgregado(producto) {
	const modalElemento = document.getElementById('modalProductoAgregado');

	if (!modalElemento || typeof bootstrap === 'undefined') {
		alert('Producto agregado al carrito.');
		return;
	}

	modalElemento.querySelector('#modalAgregadoImagen').src = producto.imagen;
	modalElemento.querySelector('#modalAgregadoImagen').alt = producto.titulo;
	modalElemento.querySelector('#modalAgregadoTitulo').textContent = producto.titulo;
	modalElemento.querySelector('#modalAgregadoPrecio').textContent = formatearPrecio(producto.precio);

	const modalBootstrap = bootstrap.Modal.getOrCreateInstance(modalElemento);
	modalBootstrap.show();
}

function agregarProductoAlCarrito(producto) {
	if (!usuarioPuedeComprar()) {
		mostrarModalSesionCarrito();
		return;
	}

	const carrito = obtenerCarrito();
	let encontrado = false;

	for (let i = 0; i < carrito.length; i += 1) {
		if (carrito[i].id === producto.id) {
			carrito[i].cantidad += 1;
			encontrado = true;
		}
	}

	if (!encontrado) {
		carrito.push(producto);
	}

	guardarCarrito(carrito);
	mostrarModalProductoAgregado(producto);
}

// function configurarBotonesComprar() {
// 	const botonesComprar = document.getElementsByClassName('productos_btn_comprar');

// 	for (let i = 0; i < botonesComprar.length; i += 1) {
// 		botonesComprar[i].addEventListener('click', function () {
// 			const tarjeta = this.parentNode.parentNode;
// 			const producto = obtenerProductoDeTarjeta(tarjeta);
// 			agregarProductoAlCarrito(producto);
// 		});
// 	}
// }

function configurarBotonesComprar() {
    const contenedor = document.getElementById('contenedor-productos');

    if (!contenedor) {
        return;
    }

    contenedor.addEventListener('click', function (event) {
        const boton = event.target.closest('.productos_btn_comprar');

        if (boton) {
            const tarjeta = boton.parentNode.parentNode;
            const producto = obtenerProductoDeTarjeta(tarjeta);
            agregarProductoAlCarrito(producto);
        }
    });
}

function calcularSubtotal(carrito) {
	let subtotal = 0;

	for (let i = 0; i < carrito.length; i += 1) {
		subtotal += carrito[i].precio * carrito[i].cantidad;
	}

	return subtotal;
}

function actualizarResumen(carrito) {
	const subtotal = calcularSubtotal(carrito);
	const subtotalTexto = document.getElementById('carritoSubtotal');
	const totalTexto = document.getElementById('carritoTotal');
	const botonConfirmarCompra = document.getElementById('btnConfirmarCompra');
	const puedeComprar = usuarioPuedeComprar();

	if (subtotalTexto) {
		subtotalTexto.textContent = formatearPrecio(subtotal);
	}

	if (totalTexto) {
		totalTexto.textContent = formatearPrecio(subtotal);
	}

	if (botonConfirmarCompra) {
		botonConfirmarCompra.disabled = carrito.length === 0 || !puedeComprar;
		botonConfirmarCompra.textContent = puedeComprar ? 'Finalizar compra' : 'Iniciá sesión para comprar';
	}
}

function eliminarProducto(index) {
	const carrito = obtenerCarrito();
	carrito.splice(index, 1);
	guardarCarrito(carrito);
	renderizarCarrito();
}

function cambiarCantidad(index, cambio) {
	const carrito = obtenerCarrito();
	carrito[index].cantidad += cambio;

	if (carrito[index].cantidad <= 0) {
		carrito.splice(index, 1);
	}

	guardarCarrito(carrito);
	renderizarCarrito();
}

function crearItemCarrito(producto, index) {
	const item = document.createElement('div');
	item.className = 'cart-item d-flex flex-column flex-md-row gap-4';
	item.innerHTML =
		'<div class="cart-book-cover d-flex align-items-center justify-content-center">' +
		'<img src="' + producto.imagen + '" alt="' + producto.titulo + '" class="img-fluid" />' +
		'</div>' +
		'<div class="flex-grow-1">' +
		'<div class="d-flex flex-column flex-md-row justify-content-between gap-3">' +
		'<div>' +
		'<span class="catalog-label">Libro</span>' +
		'<h2 class="h4 mb-1">' + producto.titulo + '</h2>' +
		'<p class="mb-2 cart-meta">' + producto.autor + '</p>' +
		'</div>' +
		'<p class="cart-price mb-0">' + formatearPrecio(producto.precio * producto.cantidad) + '</p>' +
		'</div>' +
		'<div class="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">' +
		'<div class="cart-qty" aria-label="Cantidad de productos">' +
		'<button type="button" class="btn cart-qty-btn" data-accion="restar" data-index="' + index + '">-</button>' +
		'<span>' + producto.cantidad + '</span>' +
		'<button type="button" class="btn cart-qty-btn" data-accion="sumar" data-index="' + index + '">+</button>' +
		'</div>' +
		'<a href="#" class="link-brand" data-accion="eliminar" data-index="' + index + '">Eliminar</a>' +
		'</div>' +
		'</div>';

	return item;
}

function configurarEventosCarrito() {
	const botonesCantidad = document.getElementsByClassName('cart-qty-btn');
	const enlacesEliminar = document.querySelectorAll('[data-accion="eliminar"]');

	for (let i = 0; i < botonesCantidad.length; i += 1) {
		botonesCantidad[i].addEventListener('click', function () {
			const index = parseInt(this.getAttribute('data-index'), 10);
			const accion = this.getAttribute('data-accion');

			if (accion === 'sumar') {
				cambiarCantidad(index, 1);
			} else {
				cambiarCantidad(index, -1);
			}
		});
	}

	for (let i = 0; i < enlacesEliminar.length; i += 1) {
		enlacesEliminar[i].addEventListener('click', function (event) {
			event.preventDefault();
			const index = parseInt(this.getAttribute('data-index'), 10);
			eliminarProducto(index);
		});
	}
}

function renderizarCarrito() {
	const contenedorItems = document.getElementById('carritoItems');
	const estadoVacio = document.getElementById('carritoVacio');
	const carrito = obtenerCarrito();

	if (!contenedorItems || !estadoVacio) {
		return;
	}

	contenedorItems.innerHTML = '';

	if (carrito.length === 0) {
		estadoVacio.style.display = 'block';
		actualizarResumen(carrito);
		return;
	}

	estadoVacio.style.display = 'none';

	for (let i = 0; i < carrito.length; i += 1) {
		const item = crearItemCarrito(carrito[i], i);
		contenedorItems.appendChild(item);

		if (i < carrito.length - 1) {
			const linea = document.createElement('hr');
			linea.className = 'cart-divider';
			contenedorItems.appendChild(linea);
		}
	}

	actualizarResumen(carrito);
	configurarEventosCarrito();
}

window.addEventListener('load', function () {
	const tipoPagina = document.body.getAttribute('data-rol-pagina');

	if (tipoPagina !== 'cliente') {
		return;
	}

	if (document.getElementsByClassName('productos_btn_comprar').length > 0) {
		configurarBotonesComprar();
	}

	if (document.getElementById('carritoItems')) {
		renderizarCarrito();
		configurarConfirmacionCompra();
	}
});
