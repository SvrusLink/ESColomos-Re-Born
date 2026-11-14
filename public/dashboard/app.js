token = localStorage.getItem('token');

if (!token) {
    window.location.href = '../';
    console.log("No hay token")
}

async function obtenerDatosProtegidos() {
    const token = localStorage.getItem('token');

    const respuesta = await fetch('/ceti/alumnos', {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`, // Aquí inyectas el token
            'Content-Type': 'application/json'
        }
    });

    if (respuesta.status === 401 || respuesta.status === 403) {
        alert('Tu sesión ha expirado o no tienes permisos');
        localStorage.removeItem('token'); // Borramos el token inválido
        window.location.href = '/login.html';
    } else {
        const datos = await respuesta.json();
        console.log('Datos obtenidos:', datos);
    }
}