async function cargarHorario() {
  const token = localStorage.getItem('token');
  const registro = localStorage.getItem('registroAlumno');

  if (!token || !registro) {
    window.location.href = '../index.html';
    return;
  }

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

    if (!respuesta.ok) {
      estadoHorario.textContent = data.mensaje || 'No se pudo cargar el horario.';
      return;
    }

    infoGrupo.textContent = `Grupo: ${data.grupo || 'Sin asignar'}`;

    if (!data.horario || data.horario.length === 0) {
      estadoHorario.textContent = 'No hay módulos registrados para este grupo.';
      return;
    }

    estadoHorario.textContent = '';
    bodyHorario.innerHTML = '';

    data.horario.forEach((clase) => {
      const fila = document.createElement('tr');
      fila.innerHTML = `
        <td>${clase.dia || '-'}</td>
        <td>${clase.hora_inicio || '-'}</td>
        <td>${clase.hora_salida || '-'}</td>
        <td>${clase.materia || 'Sin materia'}</td>
        <td>${clase.maestro || 'Sin maestro'}</td>
        <td>${clase.aula || '-'}</td>
        <td>${clase.tipo || '-'}</td>
      `;
      bodyHorario.appendChild(fila);
    });
  } catch (error) {
    console.error('Error al cargar horario:', error);
    estadoHorario.textContent = 'Error de conexión al obtener el horario.';
  }
}

document.addEventListener('DOMContentLoaded', cargarHorario);