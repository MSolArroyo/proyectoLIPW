
function esVistaHistorialAdmin() {
	const body = document.body;

	if (!body) {
		return false;
	}

	return body.getAttribute('data-vista-historial') === 'admin';
}

function obtenerUsuarioActivoHistorial() {
	return obtenerSesionActiva() || '';
}

function obtenerPedidosHistorial() {
	const pedidosGuardados = localStorage.getItem(PEDIDOS_STORAGE_KEY);

	if (!pedidosGuardados) {
		return [];
	}

	const pedidos = JSON.parse(pedidosGuardados);
	const pedidosNormalizados = [];

	for (let i = 0; i < pedidos.length; i += 1) {
		pedidosNormalizados.push(normalizarPedidoHistorial(pedidos[i]));
	}

	return pedidosNormalizados;
}

function esLista(valor) {
	if (!valor) {
		return false;
	}

	if (typeof valor === 'string') {
		return false;
	}

	if (valor.length === undefined) {
		return false;
	}

	return true;
}

function normalizarPedidoHistorial(pedido) {
	let productos = [];
	const fechaObjeto = obtenerFechaPedido(pedido);
	let totalPedido = 0;
	let idPedido = 'SIN-ID';
	let usuarioPedido = 'invitado';
	let fechaTexto = '';
	let fechaISO = '';
	const pedidoNormalizado = {};

	if (esLista(pedido.productos)) {
		productos = pedido.productos;
	}

	if (typeof pedido.total === 'number') {
		totalPedido = pedido.total;
	} else {
		totalPedido = calcularTotalPedido(productos);
	}

	if (pedido.id) {
		idPedido = pedido.id;
	}

	if (pedido.usuario) {
		usuarioPedido = pedido.usuario;
	}

	if (pedido.fecha) {
		fechaTexto = pedido.fecha;
	} else {
		fechaTexto = formatearFechaHistorial(fechaObjeto);
	}

	if (pedido.fechaISO) {
		fechaISO = pedido.fechaISO;
	} else {
		if (fechaObjeto) {
			fechaISO = fechaObjeto.toISOString();
		}
	}

	pedidoNormalizado.id = idPedido;
	pedidoNormalizado.usuario = usuarioPedido;
	pedidoNormalizado.fecha = fechaTexto;
	pedidoNormalizado.fechaISO = fechaISO;
	pedidoNormalizado.fechaObjeto = fechaObjeto;
	pedidoNormalizado.productos = productos;
	pedidoNormalizado.total = totalPedido;
	pedidoNormalizado.cantidadTotal = calcularCantidadTotalPedido(productos);

	return pedidoNormalizado;
}

function obtenerFechaPedido(pedido) {
	if (pedido.fechaISO) {
		const fechaISO = new Date(pedido.fechaISO);

		if (!Number.isNaN(fechaISO.getTime())) {
			return fechaISO;
		}
	}

	if (!pedido.fecha) {
		return null;
	}

	const partesFechaYHora = pedido.fecha.split(',');
	const partesFecha = partesFechaYHora[0].split('/');
	let partesHora = [];
	let dia = 0;
	let mes = 0;
	let anio = 0;
	let hora = 0;
	let minuto = 0;
	let segundo = 0;

	if (partesFecha.length !== 3) {
		return null;
	}

	dia = parseInt(partesFecha[0], 10);
	mes = parseInt(partesFecha[1], 10) - 1;
	anio = parseInt(partesFecha[2], 10);

	if (partesFechaYHora.length > 1) {
		partesHora = partesFechaYHora[1].trim().split(':');

		if (partesHora.length > 0 && partesHora[0] !== '') {
			hora = parseInt(partesHora[0], 10);
		}

		if (partesHora.length > 1 && partesHora[1] !== '') {
			minuto = parseInt(partesHora[1], 10);
		}

		if (partesHora.length > 2 && partesHora[2] !== '') {
			segundo = parseInt(partesHora[2], 10);
		}
	}

	return new Date(anio, mes, dia, hora, minuto, segundo);
}

function calcularTotalPedido(productos) {
	let total = 0;

	for (let i = 0; i < productos.length; i += 1) {
		const precio = Number(productos[i].precio) || 0;
		const cantidad = Number(productos[i].cantidad) || 0;
		total += precio * cantidad;
	}

	return total;
}

function calcularCantidadTotalPedido(productos) {
	let cantidad = 0;

	for (let i = 0; i < productos.length; i += 1) {
		cantidad += Number(productos[i].cantidad) || 0;
	}

	return cantidad;
}

function formatearMontoHistorial(monto) {
	return '$' + monto.toLocaleString('es-AR');
}

function formatearFechaHistorial(fecha) {
	if (!fecha) {
		return 'Sin fecha';
	}

	return fecha.toLocaleString('es-AR');
}

function obtenerPedidosVisiblesHistorial(pedidos) {
	if (esVistaHistorialAdmin()) {
		return pedidos;
	}

	const usuarioActivo = obtenerUsuarioActivoHistorial();
	const pedidosVisibles = [];

	for (let i = 0; i < pedidos.length; i += 1) {
		if (pedidos[i].usuario === usuarioActivo) {
			pedidosVisibles.push(pedidos[i]);
		}
	}

	return pedidosVisibles;
}

function configurarVistaHistorial() {
	const grupoUsuario = document.getElementById('filtroUsuarioGrupo');
	const tag = document.getElementById('historialTag');
	const titulo = document.getElementById('historialTitulo');
	const resumen = document.getElementById('historialResumen');

	if (esVistaHistorialAdmin()) {
		if (grupoUsuario) {
			grupoUsuario.classList.remove('d-none');
		}

		if (tag) {
			tag.textContent = 'Administración';
		}

		if (titulo) {
			titulo.textContent = 'Historial de ventas';
		}

		if (resumen) {
			resumen.textContent = 'Filtrá las compras para revisar ventas, clientes y montos.';
		}

		return;
	}

	if (grupoUsuario) {
		grupoUsuario.classList.add('d-none');
	}

	if (tag) {
		tag.textContent = 'Historial';
	}

	if (titulo) {
		titulo.textContent = 'De compras';
	}
}

function llenarFiltroUsuarios(pedidos) {
	const selectUsuario = document.getElementById('filtroUsuario');
	const usuarioActivo = obtenerUsuarioActivoHistorial();

	if (!selectUsuario) {
		return;
	}

	selectUsuario.innerHTML = '';

	const opcionBase = document.createElement('option');

	if (esVistaHistorialAdmin()) {
		opcionBase.value = '';
		opcionBase.textContent = 'Todos los usuarios';
	} else {
		opcionBase.value = usuarioActivo;
		opcionBase.textContent = 'Mis compras';
	}

	selectUsuario.appendChild(opcionBase);

	if (!esVistaHistorialAdmin()) {
		selectUsuario.value = usuarioActivo;
		return;
	}

	const usuariosMap = {};
	const usuarios = [];

	for (let i = 0; i < pedidos.length; i += 1) {
		const usuario = pedidos[i].usuario;

		if (!usuariosMap[usuario]) {
			usuariosMap[usuario] = true;
			usuarios.push(usuario);
		}
	}

	usuarios.sort(function (a, b) {
		return a.localeCompare(b);
	});

	for (let i = 0; i < usuarios.length; i += 1) {
		const option = document.createElement('option');
		option.value = usuarios[i];
		option.textContent = usuarios[i];
		selectUsuario.appendChild(option);
	}

	if (usuarioActivo && usuariosMap[usuarioActivo]) {
		selectUsuario.value = usuarioActivo;
	}
}

function obtenerFiltrosHistorial() {
	const selectUsuario = document.getElementById('filtroUsuario');
	const inputFechaDesde = document.getElementById('filtroFechaDesde');
	const inputFechaHasta = document.getElementById('filtroFechaHasta');
	const inputMontoMin = document.getElementById('filtroMontoMin');
	const inputMontoMax = document.getElementById('filtroMontoMax');
	const filtros = {
		usuario: '',
		fechaDesde: '',
		fechaHasta: '',
		montoMin: null,
		montoMax: null
	};

	if (selectUsuario) {
		filtros.usuario = selectUsuario.value;
	}

	if (inputFechaDesde) {
		filtros.fechaDesde = inputFechaDesde.value;
	}

	if (inputFechaHasta) {
		filtros.fechaHasta = inputFechaHasta.value;
	}

	if (inputMontoMin && inputMontoMin.value !== '') {
		filtros.montoMin = Number(inputMontoMin.value);
	}

	if (inputMontoMax && inputMontoMax.value !== '') {
		filtros.montoMax = Number(inputMontoMax.value);
	}

	return filtros;
}

function filtrarPedidosHistorial(pedidos, filtros) {
	const pedidosFiltrados = [];
	let fechaDesde = null;
	let fechaHasta = null;

	if (filtros.fechaDesde) {
		fechaDesde = new Date(filtros.fechaDesde + 'T00:00:00');
	}

	if (filtros.fechaHasta) {
		fechaHasta = new Date(filtros.fechaHasta + 'T23:59:59');
	}

	for (let i = 0; i < pedidos.length; i += 1) {
		const pedido = pedidos[i];
		let coincide = true;

		if (filtros.usuario && pedido.usuario !== filtros.usuario) {
			coincide = false;
		}

		if (fechaDesde && (!pedido.fechaObjeto || pedido.fechaObjeto < fechaDesde)) {
			coincide = false;
		}

		if (fechaHasta && (!pedido.fechaObjeto || pedido.fechaObjeto > fechaHasta)) {
			coincide = false;
		}

		if (filtros.montoMin !== null && pedido.total < filtros.montoMin) {
			coincide = false;
		}

		if (filtros.montoMax !== null && pedido.total > filtros.montoMax) {
			coincide = false;
		}

		if (coincide) {
			pedidosFiltrados.push(pedido);
		}
	}

	return pedidosFiltrados;
}

function crearListaProductosPedido(productos) {
	if (productos.length === 0) {
		return 'Sin productos';
	}

	let html = '<ul class="historial-productos-lista">';

	for (let i = 0; i < productos.length; i += 1) {
		html += '<li>' + productos[i].titulo + ' x' + productos[i].cantidad + '</li>';
	}

	html += '</ul>';
	return html;
}

function contarClientesUnicos(pedidos) {
	const clientesMap = {};
	let total = 0;

	for (let i = 0; i < pedidos.length; i += 1) {
		if (!clientesMap[pedidos[i].usuario]) {
			clientesMap[pedidos[i].usuario] = true;
			total += 1;
		}
	}

	return total;
}

function renderizarMetricasHistorial(pedidos) {
	const totalVentas = document.getElementById('metricTotalVentas');
	const totalPedidos = document.getElementById('metricTotalPedidos');
	const totalUnidades = document.getElementById('metricTotalUnidades');
	const totalClientes = document.getElementById('metricTotalClientes');
	let montoTotal = 0;
	let unidadesTotales = 0;

	if (!totalVentas || !totalPedidos || !totalUnidades || !totalClientes) {
		return;
	}

	for (let i = 0; i < pedidos.length; i += 1) {
		montoTotal += pedidos[i].total;
		unidadesTotales += pedidos[i].cantidadTotal;
	}

	totalVentas.textContent = formatearMontoHistorial(montoTotal);
	totalPedidos.textContent = String(pedidos.length);
	totalUnidades.textContent = String(unidadesTotales);
	totalClientes.textContent = String(contarClientesUnicos(pedidos));
}

function renderizarHistorial(pedidos) {
	const tbody = document.getElementById('historialPedidosBody');
	const estadoVacio = document.getElementById('historialVacio');
	const resumen = document.getElementById('historialResumen');

	if (!tbody || !estadoVacio || !resumen) {
		return;
	}

	tbody.innerHTML = '';
	renderizarMetricasHistorial(pedidos);

	if (pedidos.length === 0) {
		estadoVacio.classList.remove('d-none');
		resumen.textContent = esVistaHistorialAdmin() ? '0 ventas encontradas.' : '0 pedidos encontrados.';
		return;
	}

	estadoVacio.classList.add('d-none');

	let montoAcumulado = 0;

	for (let i = 0; i < pedidos.length; i += 1) {
		montoAcumulado += pedidos[i].total;

		const fila = document.createElement('tr');
		fila.innerHTML =
			'<th scope="row">' + pedidos[i].id + '</th>' +
			'<td>' + pedidos[i].usuario + '</td>' +
			'<td>' + crearListaProductosPedido(pedidos[i].productos) + '</td>' +
			'<td>' + pedidos[i].cantidadTotal + '</td>' +
			'<td>' + formatearMontoHistorial(pedidos[i].total) + '</td>' +
			'<td>' + formatearFechaHistorial(pedidos[i].fechaObjeto) + '</td>';

		tbody.appendChild(fila);
	}

	if (pedidos.length === 1) {
		resumen.textContent = pedidos.length + ' pedido encontrado · Total: ' + formatearMontoHistorial(montoAcumulado);
	} else {
		if (esVistaHistorialAdmin()) {
			resumen.textContent = pedidos.length + ' ventas encontradas · Total: ' + formatearMontoHistorial(montoAcumulado);
		} else {
			resumen.textContent = pedidos.length + ' pedidos encontrados · Total: ' + formatearMontoHistorial(montoAcumulado);
		}
	}
}

function aplicarFiltrosHistorial() {
	const pedidos = obtenerPedidosVisiblesHistorial(obtenerPedidosHistorial());
	const filtros = obtenerFiltrosHistorial();
	const pedidosFiltrados = filtrarPedidosHistorial(pedidos, filtros);

	pedidosFiltrados.sort(function (a, b) {
		let fechaA = 0;
		let fechaB = 0;

		if (a.fechaObjeto) {
			fechaA = a.fechaObjeto.getTime();
		}

		if (b.fechaObjeto) {
			fechaB = b.fechaObjeto.getTime();
		}

		return fechaB - fechaA;
	});

	renderizarHistorial(pedidosFiltrados);
}

function limpiarFiltrosHistorial() {
	const selectUsuario = document.getElementById('filtroUsuario');
	const inputFechaDesde = document.getElementById('filtroFechaDesde');
	const inputFechaHasta = document.getElementById('filtroFechaHasta');
	const inputMontoMin = document.getElementById('filtroMontoMin');
	const inputMontoMax = document.getElementById('filtroMontoMax');
	const usuarioActivo = obtenerUsuarioActivoHistorial();
	let opcionUsuario = null;

	if (selectUsuario) {
		if (!esVistaHistorialAdmin()) {
			selectUsuario.value = usuarioActivo;
		} else {
			opcionUsuario = selectUsuario.querySelector('option[value="' + usuarioActivo + '"]');

			if (opcionUsuario) {
				selectUsuario.value = usuarioActivo;
			} else {
				selectUsuario.value = '';
			}
		}
	}

	if (inputFechaDesde) {
		inputFechaDesde.value = '';
	}

	if (inputFechaHasta) {
		inputFechaHasta.value = '';
	}

	if (inputMontoMin) {
		inputMontoMin.value = '';
	}

	if (inputMontoMax) {
		inputMontoMax.value = '';
	}

	aplicarFiltrosHistorial();
}

function configurarFiltrosHistorial() {
	const ids = ['filtroUsuario', 'filtroFechaDesde', 'filtroFechaHasta', 'filtroMontoMin', 'filtroMontoMax'];

	for (let i = 0; i < ids.length; i += 1) {
		const elemento = document.getElementById(ids[i]);

		if (elemento) {
			elemento.addEventListener('input', aplicarFiltrosHistorial);
			elemento.addEventListener('change', aplicarFiltrosHistorial);
		}
	}

	const botonLimpiar = document.getElementById('btnLimpiarHistorial');

	if (botonLimpiar) {
		botonLimpiar.addEventListener('click', limpiarFiltrosHistorial);
	}
}

document.addEventListener('DOMContentLoaded', function () {
	if (!document.getElementById('historialPedidosBody')) {
		return;
	}

	const pedidos = obtenerPedidosVisiblesHistorial(obtenerPedidosHistorial());
	configurarVistaHistorial();
	llenarFiltroUsuarios(pedidos);
	configurarFiltrosHistorial();
	aplicarFiltrosHistorial();
});