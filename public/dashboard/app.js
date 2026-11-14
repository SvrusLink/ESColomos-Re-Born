const token = localStorage.getItem('token');
const registro = localStorage.getItem('registroAlumno');


if (!token) {
    window.location.href = '../';
    console.log("No hay token")
}

async function obtenerDatosProtegidos() {
    try{
        const respuesta = await fetch(`/ceti/alumnos/${registro}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`, 
                'Content-Type': 'application/json'
            }
        });
        
        if (respuesta.status === 401 || respuesta.status === 403) {
            alert('Tu sesión ha expirado o no tienes permisos');
            localStorage.removeItem('token'); // Borramos el token inválido
            localStorage.removeItem('registroAlumno'); 
            window.location.href = '/login.html';
            return;
        }

        const data = await respuesta.json();
        console.log('Datos protegidos obtenidos:', data);

        if(!respuesta.ok) {
            document.getElementById('nombreUser').textContent = data.mensaje || "Error al obtener datos";
            return;
        }

        const nombreCompleto = `${data.nombre} ${data.apellido}`;

        document.getElementById('nombreUser').textContent = nombreCompleto;
        document.getElementById('registroUser').textContent = data.registro;
        document.getElementById('fotoUser').src = data.foto || '../img/logoCeti.png';
        document.getElementById('grupoUser').textContent = data.grupo || '--';
        document.getElementById('carreraUser').textContent = data.carrera || '--';
        document.getElementById('nivelUser').textContent = data.nivel || '--';
        document.getElementById('estadoUser').textContent = data.estado || '--';
        document.getElementById('turnoUser').textContent = data.turno || '--';

    }catch (error) {
        console.error('Error al obtener datos protegidos:', error);
    }
}

obtenerDatosProtegidos();