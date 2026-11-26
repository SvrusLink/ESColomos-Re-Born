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
            localStorage.removeItem('token');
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

        const fotoUser = document.getElementById('fotoUser');
        fotoUser.onerror = () => {
            fotoUser.onerror = null;
            fotoUser.src = '../img/alumnos/avatarDefault.png';
        };

        const nombreCompleto = `${data.nombre} ${data.apellido}`;

        document.getElementById('nombreUser').textContent = nombreCompleto;
        document.getElementById('registroUser').textContent = data.registro;
        if(data.avatar){
            fotoUser.src = `../img/alumnos/${data.avatar}`
        }else{
            fotoUser.src = '../img/alumnos/avatarDefault.png';
        }
    
        document.getElementById('grupoUser').textContent = data.grupo || '--';
        document.getElementById('carreraUser').textContent = data.carrera || '--';
        document.getElementById('nivelUser').textContent = data.nivel || '--';
        document.getElementById('estadoUser').textContent = data.estado || '--';
        document.getElementById('turnoUser').textContent = data.turno || '--';
        document.getElementById('creditosUser').textContent = data.creditos || '0%';
        document.getElementById('promedioUser').textContent = data.promedio || 'NR';

    }catch (error) {
        console.error('Error al obtener datos protegidos:', error);
    }
}

obtenerDatosProtegidos();