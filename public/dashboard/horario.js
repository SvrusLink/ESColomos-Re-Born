const token = localStorage.getItem('token');
const registro = localStorage.getItem('registroAlumno');


if (!token) {
  window.location.href = '../';
  console.log("No hay token")
}

const DIAS = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];

function normalizarDia(dia) {
  return (dia || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function recortarHora(hora) {
  return (hora || '').slice(0, 5);
}

function crearHorario(clases, bodyHorario) {
  const horas = [...new Set(clases.map((c) => recortarHora(c.hora_inicio)))].sort();
  bodyHorario.innerHTML = '';

  horas.forEach((hora) => {
    const fila = document.createElement('tr');

    const celdaHora = document.createElement('th');
    celdaHora.scope = 'row';
    celdaHora.className = 'col-hora';
    celdaHora.textContent = hora;
    fila.appendChild(celdaHora);

    DIAS.forEach((dia) => {
      const celda = document.createElement('td');
      const clase = clases.find((c) => normalizarDia(c.dia) === dia && recortarHora(c.hora_inicio) === hora);

      if (clase) {
        celda.classList.add('ocupada');

        const materia = document.createElement('strong');
        materia.textContent = clase.materia || 'Sin materia';

        const maestro = document.createElement('small');
        maestro.textContent = clase.maestro || 'Sin maestro';

        const aula = document.createElement('small');
        aula.textContent = `Aula ${clase.aula || '-'}`;

        celda.append(materia, document.createElement('br'), maestro, document.createElement('br'), aula);
      }
      fila.appendChild(celda);
    });

    bodyHorario.appendChild(fila);
  });

}

async function cargarHorario() {
  const infoGrupo = document.getElementById('infoGrupo');
  const estadoHorario = document.getElementById('estadoHorario');
  const bodyHorario = document.getElementById('bodyHorario');

  try {
    const respuesta = await fetch(`/ceti/alumnos/${registro}/horario`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await respuesta.json();

    if (respuesta.status == 403) {
      console.log("Token expirado")
      localStorage.removeItem('token');
      localStorage.removeItem('registroAlumno');
      window.location.href = '../';
    } else if (!respuesta.ok) {
      estadoHorario.textContent = data.mensaje || 'No se pudo cargar el horario.';
      return;
    }

    infoGrupo.textContent = `Grupo: ${data.grupo || 'Sin asignar'}`;

    if (!data.horario || data.horario.length === 0) {
      estadoHorario.textContent = 'No hay módulos registrados para este grupo.';
      return;
    }

    estadoHorario.textContent = '';
    crearHorario(data.horario, bodyHorario);
  } catch (error) {
    console.error('Error al cargar horario:', error);
    estadoHorario.textContent = 'Error de conexión al obtener el horario.';
  }
}

document.addEventListener('DOMContentLoaded', cargarHorario);