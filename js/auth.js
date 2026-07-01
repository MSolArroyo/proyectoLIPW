const USUARIOS_STORAGE_KEY = 'solariUsuarios';
const SESION_STORAGE_KEY = 'solariSesionActiva';

const usuariosIniciales = [
	{
		usuario: 'administrador',
		password: 'administrador',
		nombre: 'Administrador',
		rol: 'admin',
		habilitado: true
	},
	{
		usuario: 'usuario',
		password: 'usuario',
		nombre: 'Usuario',
		rol: 'cliente',
		habilitado: true
	}
];

function normalizarUsuarios(usuarios) {
	const usuariosNormalizados = [];

	for (let i = 0; i < usuarios.length; i += 1) {
		usuariosNormalizados.push({
			usuario: usuarios[i].usuario,
			password: usuarios[i].password,
			nombre: usuarios[i].nombre,
			rol: usuarios[i].rol || 'cliente',
			habilitado: usuarios[i].habilitado !== false
		});
	}

	return usuariosNormalizados;
}

function guardarUsuarios(usuarios) {
	localStorage.setItem(USUARIOS_STORAGE_KEY, JSON.stringify(usuarios));
}

function inicializarUsuarios() {
	const usuariosGuardados = localStorage.getItem(USUARIOS_STORAGE_KEY);

	if (!usuariosGuardados) {
		guardarUsuarios(usuariosIniciales);
		return;
	}

	guardarUsuarios(normalizarUsuarios(JSON.parse(usuariosGuardados)));
}

function obtenerUsuarios() {
	const usuariosGuardados = localStorage.getItem(USUARIOS_STORAGE_KEY);

	if (usuariosGuardados) {
		return JSON.parse(usuariosGuardados);
	}

	return [];
}

function obtenerSesionActiva() {
	return localStorage.getItem(SESION_STORAGE_KEY);
}

function guardarSesion(usuario) {
	localStorage.setItem(SESION_STORAGE_KEY, usuario.usuario);
}

function limpiarSesion() {
	localStorage.removeItem(SESION_STORAGE_KEY);
}

function buscarUsuario(usuarios, usuarioIngresado, passwordIngresada) {
	for (let i = 0; i < usuarios.length; i += 1) {
		if (
			usuarios[i].usuario === usuarioIngresado &&
			usuarios[i].password === passwordIngresada
		) {
			return usuarios[i];
		}
	}

	return null;
}

function buscarUsuarioPorNombre(usuarios, nombreUsuario) {
	for (let i = 0; i < usuarios.length; i += 1) {
		if (usuarios[i].usuario === nombreUsuario) {
			return usuarios[i];
		}
	}

	return null;
}

function buscarUsuarioPorUsuario(usuarios, nombreUsuario) {
	return buscarUsuarioPorNombre(usuarios, nombreUsuario);
}

function autenticarUsuario(usuarioIngresado, passwordIngresada) {
	const usuarios = obtenerUsuarios();
	const usuarioValidado = buscarUsuario(
		usuarios,
		usuarioIngresado,
		passwordIngresada
	);

	if (!usuarioValidado) {
		return { exito: false, mensaje: 'Usuario o contraseña incorrectos.' };
	}

	if (usuarioValidado.habilitado === false) {
		return { exito: false, mensaje: 'Tu usuario está deshabilitado.' };
	}

	return { exito: true, usuario: usuarioValidado };
}

function obtenerRolSesion() {
	const nombreUsuario = obtenerSesionActiva();

	if (!nombreUsuario) {
		return '';
	}

	const usuarios = obtenerUsuarios();
	const usuarioSesion = buscarUsuarioPorNombre(usuarios, nombreUsuario);

	if (!usuarioSesion) {
		return '';
	}

	return usuarioSesion.rol;
}

function crearUsuario(usuario) {
	const usuarios = obtenerUsuarios();
	const usuarioExistente = buscarUsuarioPorUsuario(usuarios, usuario.usuario);

	if (usuarioExistente) {
		return false;
	}

	usuarios.push({
		usuario: usuario.usuario,
		password: usuario.password,
		nombre: usuario.nombre,
		rol: usuario.rol,
		habilitado: true
	});

	guardarUsuarios(usuarios);
	return true;
}

function cambiarEstadoUsuario(nombreUsuario) {
	const usuarios = obtenerUsuarios();

	for (let i = 0; i < usuarios.length; i += 1) {
		if (usuarios[i].usuario === nombreUsuario) {
			usuarios[i].habilitado = !usuarios[i].habilitado;
			break;
		}
	}

	guardarUsuarios(usuarios);
}
