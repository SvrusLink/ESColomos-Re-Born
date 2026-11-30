const token = localStorage.getItem('token');
const registro = localStorage.getItem('registroAlumno');


if (!token) {
    console.log("No hay token")
    window.location.href = '../';
}

function crearMaterias(materias, grupo, bodyMaterias) {

    bodyMaterias.innerHTML = '';
    const listaMaterias = new Set();

    materias.forEach((materia) => {
        const { materia: nombreMateria, maestro, tipo } = materia;

        if (!listaMaterias.has(nombreMateria)) {
            const fila = document.createElement('tr');
            const materiaName = document.createElement('td');
            const docente = document.createElement('td');
            const grupoDato = document.createElement('td');
            const tipoDato = document.createElement('td');

            materiaName.textContent = nombreMateria || 'Sin materia';
            docente.textContent = maestro || 'Sin maestro';
            grupoDato.textContent = grupo || 'Sin grupo';
            tipoDato.textContent = tipo || 'Sin tipo';

            fila.appendChild(materiaName);
            fila.appendChild(docente);
            fila.appendChild(grupoDato);
            fila.appendChild(tipoDato);

            bodyMaterias.appendChild(fila);
            listaMaterias.add(nombreMateria);
        }
    });
}

async function cargarMaterias() {
    const estadoMaterias = document.getElementById('estadoMaterias');
    const bodyMaterias = document.getElementById('bodyMaterias');

    try {
        const respuesta = await fetch(`/ceti/alumnos/${registro}/materias`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        const data = await respuesta.json();
        console.log(data);

        if (respuesta.status == 403) {
            console.log("Token expirado")
            localStorage.removeItem('token');
            localStorage.removeItem('registroAlumno');
            window.location.href = '../';
        } else if (!respuesta.ok) {
            estadoMaterias.textContent = data.mensaje || 'No se pudo cargar la tira de materias.';
            return;
        }

        if (!data.materias || data.materias.length === 0) {
            estadoMaterias.textContent = 'No hay materias registradas.';
            return;
        }

        estadoMaterias.textContent = '';
        crearMaterias(data.materias, data.grupo, bodyMaterias);
    } catch (error) {
        console.error('Error al cargar la tira de materias:', error);
        estadoMaterias.textContent = 'Error de conexión al obtener las materias.';
    }
}

document.addEventListener('DOMContentLoaded', cargarMaterias);