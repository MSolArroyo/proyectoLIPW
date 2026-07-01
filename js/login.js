// Guarda en LocalStorage los usuarios que se usan para el login.
function inicializarSesion() {
	inicializarUsuarios();
	actualizarNavegacionRol();
	actualizarNavegacionSesion();

	if (document.getElementById('btnLogin')) {
		configurarPaginaLogin();
		return;
	}

	protegerPagina();
	cargarEventosSesion();
	configurarGestionUsuariosAdmin();

};

function obtenerContenedorNavegacion() {
	return document.querySelector('.navbar-nav.ms-auto');
}

function crearNavItem(texto, href, opciones) {
	const item = document.createElement('li');
	const enlace = document.createElement('a');
	const textoEnlace = texto || '';
	const config = opciones || {};

	item.className = 'nav-item';

	if (config.id) {
		item.id = config.id;
	}

	enlace.className = 'nav-link';
	enlace.href = href;

	if (config.activo) {
		enlace.classList.add('active');
		enlace.setAttribute('aria-current', 'page');
	}

	if (config.icono) {
		const icono = document.createElement('i');
		icono.className = config.icono;
		enlace.appendChild(icono);

		if (textoEnlace) {
			enlace.appendChild(document.createTextNode(' ' + textoEnlace));
		}
	} else {
		enlace.textContent = textoEnlace;
	}

	item.appendChild(enlace);
	return item;
}

function obtenerEtiquetaPaginaActual() {
	const path = window.location.pathname;
	const partes = path.split('/');
	return partes[partes.length - 1] || 'index.html';
}

function actualizarNavegacionRol() {
	const nav = obtenerContenedorNavegacion();
	const sesionActiva = obtenerSesionActiva();
	const rol = obtenerRolSesion();
	const paginaActual = obtenerEtiquetaPaginaActual();
	let destinoCarrito = 'login.html';
	let carritoItem = null;

	if (!nav || paginaActual === 'login.html') {
		return;
	}

	nav.innerHTML = '';

	if (sesionActiva && rol === 'admin') {
		nav.appendChild(crearNavItem('Inicio', 'index.html', { activo: paginaActual === 'index.html' }));
		nav.appendChild(crearNavItem('Catálogo', 'productos-admin.html', { activo: paginaActual === 'productos-admin.html' }));
		nav.appendChild(crearNavItem('Categorías', 'categorias-admin.html', { activo: paginaActual === 'categorias-admin.html' }));
		nav.appendChild(crearNavItem('Usuarios', 'admin-usuarios.html', {
			activo: paginaActual === 'admin-usuarios.html',
			icono: 'bi bi-people me-1'
		}));
		nav.appendChild(crearNavItem('Historial', 'historial-pedidos-admin.html', {
			activo: paginaActual === 'historial-pedidos-admin.html',
			icono: 'bi bi-clock-history'
		}));
		nav.appendChild(crearNavItem('Cerrar sesión', 'login.html', { id: 'user' }));
		return;
	}

	nav.appendChild(crearNavItem('Inicio', 'index.html', { activo: paginaActual === 'index.html' }));
	nav.appendChild(crearNavItem('Catálogo', 'productos.html', { activo: paginaActual === 'productos.html' }));
	nav.appendChild(crearNavItem('Historial', 'historial-pedidos.html', {
		activo: paginaActual === 'historial-pedidos.html',
		icono: 'bi bi-clock-history'
	}));

	if (sesionActiva) {
		nav.appendChild(crearNavItem('Cerrar sesión', 'login.html', { id: 'user' }));
		destinoCarrito = 'carrito.html';
	} else {
		nav.appendChild(crearNavItem('', 'login.html', { id: 'user', icono: 'bi bi-person' }));
	}

	carritoItem = crearNavItem('', destinoCarrito, { id: 'carrito', icono: 'bi bi-basket2' });
	nav.appendChild(carritoItem);

	if (typeof actualizarIndicadorCarrito === 'function') {
		actualizarIndicadorCarrito();
	}
}

function paginaRequiereLogin() {
	const body = document.body;

	if (!body) {
		return false;
	}

	return body.getAttribute('data-requiere-login') === 'true';
}

function actualizarNavegacionSesion() {
	const contenedorUsuario = document.getElementById('user');
	actualizarNavegacionHistorial();

	if (!contenedorUsuario) {
		return;
	}

	const enlaceUsuario = contenedorUsuario.querySelector('a');

	if (!enlaceUsuario) {
		return;
	}

	if (obtenerSesionActiva()) {
		enlaceUsuario.href = 'login.html';
		enlaceUsuario.removeAttribute('aria-label');
		enlaceUsuario.removeAttribute('title');
		enlaceUsuario.textContent = 'Cerrar sesión';
		return;
	}

	enlaceUsuario.href = 'login.html';
	enlaceUsuario.setAttribute('aria-label', 'Iniciar sesión');
	enlaceUsuario.setAttribute('title', 'Iniciar sesión');
	enlaceUsuario.innerHTML = '<i class="bi bi-person"></i>';
}

function actualizarNavegacionHistorial() {
	const enlacesHistorial = document.querySelectorAll(
		'a[href="historial-pedidos.html"], a[href="historial-pedidos-admin.html"]'
	);
	const sesionActiva = obtenerSesionActiva();
	const rol = obtenerRolSesion();
	let destinoHistorial = 'login.html';

	if (sesionActiva) {
		if (rol === 'admin') {
			destinoHistorial = 'historial-pedidos-admin.html';
		} else {
			destinoHistorial = 'historial-pedidos.html';
		}
	}

	for (let i = 0; i < enlacesHistorial.length; i += 1) {
		enlacesHistorial[i].href = destinoHistorial;
		enlacesHistorial[i].innerHTML = '<i class="bi bi-clock-history"></i> Historial';
	}
}

function mostrarMensaje(texto, tipo) {
	const contenedorMensaje = document.getElementById('loginMensaje');

	if (!contenedorMensaje) {
		alert(texto);
		return;
	}

	contenedorMensaje.textContent = texto;

	if (tipo === 'danger') {
		contenedorMensaje.className = 'alert alert-danger mt-3';
	} else {
		contenedorMensaje.className = 'alert alert-success mt-3';
	}
}

// Según el rol, manda al catálogo de cliente o al panel de admin.
function irAPaginaSegunRol(rol) {
	if (rol === 'admin') {
		window.location.href = 'productos-admin.html';
		return;
	}

	window.location.href = 'productos.html';
}

// Valida las credenciales ingresadas y, si son correctas, guarda la sesión.
function loginUsuario() {
	const inputUsuario = document.getElementById('usuario');
	const inputPassword = document.getElementById('password');

	if (!inputUsuario || !inputPassword) {
		return;
	}

	const usuarioIngresado = inputUsuario.value.trim();
	const passwordIngresada = inputPassword.value.trim();

	if (!usuarioIngresado || !passwordIngresada) {
		mostrarMensaje('Completa usuario y contraseña.', 'danger');
		return;
	}

	const resultadoLogin = autenticarUsuario(usuarioIngresado, passwordIngresada);

	if (!resultadoLogin.exito) {
		mostrarMensaje(resultadoLogin.mensaje, 'danger');
		return;
	}

	const usuarioValidado = resultadoLogin.usuario;

	guardarSesion(usuarioValidado);
	mostrarMensaje('Bienvenido/a, ' + usuarioValidado.nombre + '.', 'success');
	irAPaginaSegunRol(usuarioValidado.rol);
}

// Controla qué páginas puede abrir cada rol usando la sesión guardada.
function protegerPagina() {
	const sesionActiva = obtenerSesionActiva();
	const tipoPagina = document.body.getAttribute('data-rol-pagina');
	const requiereLogin = paginaRequiereLogin();

	if (!sesionActiva) {
		if (tipoPagina === 'admin' || requiereLogin) {
			window.location.href = 'login.html';
		}

		return;
	}

	const rol = obtenerRolSesion();

	if (rol === 'admin' && tipoPagina === 'cliente') {
		window.location.href = 'productos-admin.html';
		return;
	}

	if (rol !== 'admin' && tipoPagina === 'admin') {
		window.location.href = 'productos.html';
	}
}

// Cierra la sesión actual y vuelve al login.
function cerrarSesion(event) {
	if (event) {
		event.preventDefault();
	}

	limpiarSesion();
	window.location.href = 'login.html';
}

// Conecta el botón de cerrar sesión del menú con la función cerrarSesion.
function cargarEventosSesion() {
	const contenedorUsuario = document.getElementById('user');

	if (!contenedorUsuario || !obtenerSesionActiva()) {
		return;
	}

	const enlaces = contenedorUsuario.getElementsByTagName('a');

	if (enlaces.length > 0) {
		enlaces[0].addEventListener('click', cerrarSesion);
	}
}

function mostrarMensajeUsuariosAdmin(texto, tipo) {
	const contenedorMensaje = document.getElementById('usuariosAdminMensaje');

	if (!contenedorMensaje) {
		return;
	}

	contenedorMensaje.textContent = texto;
	contenedorMensaje.className = 'alert mt-4';
	contenedorMensaje.classList.add(tipo === 'danger' ? 'alert-danger' : 'alert-success');
}

function crearTarjetaUsuarioAdmin(usuario) {
	const item = document.createElement('div');
	const contenido = document.createElement('div');
	const encabezado = document.createElement('div');
	const nombre = document.createElement('h4');
	const estado = document.createElement('span');
	const meta = document.createElement('p');
	const acciones = document.createElement('div');
	const botonEstado = document.createElement('button');
	const textoEstado = usuario.habilitado ? 'Habilitado' : 'Deshabilitado';
	const textoBoton = usuario.habilitado ? 'Deshabilitar' : 'Habilitar';

	item.className = 'admin-usuario-item';

	encabezado.className = 'd-flex align-items-center gap-2 flex-wrap';

	nombre.className = 'mb-0';
	nombre.textContent = usuario.nombre;

	estado.className = 'admin-usuario-estado ' + (usuario.habilitado ? 'activo' : 'inactivo');
	estado.textContent = textoEstado;

	meta.className = 'admin-usuario-meta mb-0';
	meta.textContent = '@' + usuario.usuario + ' · Rol: ' + usuario.rol;

	acciones.className = 'admin-usuario-acciones';

	botonEstado.type = 'button';
	botonEstado.className = 'productos_btn_limpiar';
	botonEstado.setAttribute('data-usuario-estado', usuario.usuario);
	botonEstado.textContent = textoBoton;

	encabezado.appendChild(nombre);
	encabezado.appendChild(estado);
	contenido.appendChild(encabezado);
	contenido.appendChild(meta);
	acciones.appendChild(botonEstado);
	item.appendChild(contenido);
	item.appendChild(acciones);

	return item;
}

function renderizarUsuariosAdmin() {
	const contenedorLista = document.getElementById('usuariosAdminLista');
	const contadorUsuarios = document.getElementById('usuariosAdminCount');

	if (!contenedorLista) {
		return;
	}

	const usuarios = obtenerUsuarios();
	contenedorLista.innerHTML = '';

	if (contadorUsuarios) {
		contadorUsuarios.textContent = usuarios.length + (usuarios.length === 1 ? ' usuario' : ' usuarios');
	}

	if (usuarios.length === 0) {
		contenedorLista.innerHTML = '<p class="admin-usuarios-vacio">No hay usuarios cargados.</p>';
		return;
	}

	for (let i = 0; i < usuarios.length; i += 1) {
		const item = crearTarjetaUsuarioAdmin(usuarios[i]);
		contenedorLista.appendChild(item);
	}

	const botonesEstado = contenedorLista.querySelectorAll('[data-usuario-estado]');

	for (let i = 0; i < botonesEstado.length; i += 1) {
		botonesEstado[i].addEventListener('click', function () {
			const usuario = this.getAttribute('data-usuario-estado');
			cambiarEstadoUsuario(usuario);
			renderizarUsuariosAdmin();
			mostrarMensajeUsuariosAdmin('Estado de usuario actualizado.', 'success');
		});
	}
}

function configurarGestionUsuariosAdmin() {
	const formulario = document.getElementById('formCrearUsuario');

	if (!formulario) {
		return;
	}

	renderizarUsuariosAdmin();

	formulario.addEventListener('submit', function (event) {
		event.preventDefault();

		const inputNombre = document.getElementById('nuevoNombre');
		const inputUsuario = document.getElementById('nuevoUsuario');
		const inputPassword = document.getElementById('nuevoPassword');
		const inputRol = document.getElementById('nuevoRol');

		if (!inputNombre || !inputUsuario || !inputPassword || !inputRol) {
			return;
		}

		const nuevoUsuario = {
			nombre: inputNombre.value.trim(),
			usuario: inputUsuario.value.trim(),
			password: inputPassword.value.trim(),
			rol: inputRol.value
		};

		if (!nuevoUsuario.nombre || !nuevoUsuario.usuario || !nuevoUsuario.password) {
			mostrarMensajeUsuariosAdmin('Completá todos los campos del usuario.', 'danger');
			return;
		}

		if (!crearUsuario(nuevoUsuario)) {
			mostrarMensajeUsuariosAdmin('El nombre de usuario ya existe.', 'danger');
			return;
		}

		formulario.reset();
		inputRol.value = 'cliente';
		renderizarUsuariosAdmin();
		mostrarMensajeUsuariosAdmin('Usuario creado correctamente.', 'success');
	});
}

//Configura el botón para mostrar u ocultar la contraseña. 
function configurarTogglePassword() {
	const botonToggle = document.getElementById('togglePass');
	const inputPassword = document.getElementById('password');
	const iconoToggle = document.getElementById('togglePassIcon');

	if (!botonToggle || !inputPassword || !iconoToggle) {
		return;
	}

	botonToggle.addEventListener('click', function () {
		if (inputPassword.type === 'password') {
			inputPassword.type = 'text';
			iconoToggle.classList.replace('bi-eye', 'bi-eye-slash');
		} else {
			inputPassword.type = 'password';
			iconoToggle.classList.replace('bi-eye-slash', 'bi-eye');
		}
	});
}

function configurarPaginaLogin() {
	if (obtenerSesionActiva()) {
		irAPaginaSegunRol(obtenerRolSesion());
		return;
	}

	configurarTogglePassword();

	const botonIngresar = document.getElementById('btnLogin');
	const inputPassword = document.getElementById('password');
	const inputUsuario = document.getElementById('usuario');

	if (botonIngresar) {
		botonIngresar.addEventListener('click', loginUsuario);
	}

	if (inputUsuario) {
		inputUsuario.addEventListener('keydown', function (event) {
			if (event.key === 'Enter') {
				loginUsuario();
			}
		});
	}

	if (inputPassword) {
		inputPassword.addEventListener('keydown', function (event) {
			if (event.key === 'Enter') {
				loginUsuario();
			}
		});
	}
}

inicializarSesion();
