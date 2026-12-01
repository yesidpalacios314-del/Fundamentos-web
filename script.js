// === REGISTRO DE CLIENTES ===
function registrarCliente() {
    let nombre = document.getElementById("regNombre").value;
    let tipoDoc = document.getElementById("regTipoDoc").value;
    let documento = document.getElementById("regDocumento").value;
    let correo = document.getElementById("regCorreo").value;
    let telefono = document.getElementById("regTelefono").value;
    let usuario = document.getElementById("regUsuario").value;
    let clave = document.getElementById("regClave").value;

    let txtMensaje = document.getElementById("mensajeRegistro");

    if (nombre === "" || documento === "" || correo === "" || telefono === "" || usuario === "" || clave === "") {
        txtMensaje.innerHTML = "Todos los campos son obligatorios";
        txtMensaje.style.color = "orange";
        return;
    }

    if (localStorage.getItem(usuario) !== null) {
        txtMensaje.innerHTML = "El nombre de usuario ya está registrado";
        txtMensaje.style.color = "red";
        return;
    }

    let datosCliente = {
        nombre: nombre,
        tipoDoc: tipoDoc,
        documento: documento,
        correo: correo,
        telefono: telefono,
        clave: clave
    };

    localStorage.setItem(usuario, JSON.stringify(datosCliente));

    txtMensaje.innerHTML = "¡Registro exitoso! Ya puedes iniciar sesión";
    txtMensaje.style.color = "green";

    document.getElementById("formRegistro").reset();
}

// === INICIO DE SESIÓN ===
function iniciarSesion() {
    let usuarioLogin = document.getElementById("loginUsuario").value;
    let claveLogin = document.getElementById("loginClave").value;
    
    let txtMensaje = document.getElementById("mensajeLogin");

    if (usuarioLogin === "" || claveLogin === "") {
        txtMensaje.innerHTML = "Debes completar todos los campos";
        txtMensaje.style.color = "orange";
        return;
    }

    let usuarioGuardado = localStorage.getItem(usuarioLogin);

    if (usuarioGuardado === null) {
        txtMensaje.innerHTML = "El usuario es incorrecto";
        txtMensaje.style.color = "red";
    } else {
        let datosUsuario = JSON.parse(usuarioGuardado);

        if (datosUsuario.clave === claveLogin) {
            txtMensaje.innerHTML = `¡Bienvenido, ${datosUsuario.nombre}! Acceso permitido`;
            txtMensaje.style.color = "green";
        } else {
            txtMensaje.innerHTML = "La contraseña es incorrecta";
            txtMensaje.style.color = "red";
        }
    }
}

// === FUNCIÓN PARA ALTERNAR PANTALLAS ===
function mostrarSeccion(seccion) {
    if (seccion === 'registro') {
        document.getElementById("seccionRegistro").style.display = "block";
        document.getElementById("seccionLogin").style.display = "none";
    } else {
        document.getElementById("seccionRegistro").style.display = "none";
        document.getElementById("seccionLogin").style.display = "block";
    }
}
