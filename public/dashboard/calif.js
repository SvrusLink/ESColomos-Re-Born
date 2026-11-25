const token = localStorage.getItem('token');
const registro = localStorage.getItem('registroAlumno');

if (!token || !registro) {
  console.log('No hay token o registro de alumno');
  window.location.href = '../';
}

function formatoCalif(valor, decimales = 0) {
  if (valor === null || valor === undefined || valor === '') {
    return 'NR';
  }

  const numero = Number(valor);
  if (Number.isNaN(numero)) {
    return 'NR';
  }

  return decimales > 0 ? numero.toFixed(decimales) : String(numero);
}

function crearFilaCalif(docs) {
  const fila = document.createElement('tr');

  const celdaMateria = document.createElement('td');
  celdaMateria.className = 'col-materia';
  celdaMateria.textContent = docs.materia || 'Sin materia';

  const celdaMaestro = document.createElement('td');
  celdaMaestro.textContent = docs.maestro || 'Sin maestro';

  const celdaPP = document.createElement('td');
  celdaPP.textContent = formatoCalif(docs.califPP);

  const celdaFpp = document.createElement('td');
  celdaFpp.textContent = docs.faltaPP ?? 0;

  const celdaSP = document.createElement('td');
  celdaSP.textContent = formatoCalif(docs.califSP);

  const celdaFsp = document.createElement('td');
  celdaFsp.textContent = docs.faltaSP ?? 0;

  const celdaTP = document.createElement('td');
  celdaTP.textContent = formatoCalif(docs.califTP);

  const celdaFtp = document.createElement('td');
  celdaFtp.textContent = docs.faltaTP ?? 0;

  const celdaFinal = document.createElement('td');
  celdaFinal.className = 'col-final';
  celdaFinal.textContent = formatoCalif(docs.califFinal, 2);

  fila.append(
    celdaMateria,
    celdaMaestro,
    celdaPP,
    celdaFpp,
    celdaSP,
    celdaFsp,
    celdaTP,
    celdaFtp,
    celdaFinal
  );

  return fila;
}

function pintarCalif(calificaciones, bodyCalif) {
  bodyCalif.innerHTML = '';

  calificaciones.forEach((item) => {
    bodyCalif.appendChild(crearFilaCalif(item));
  });
}

async function cargarCalif() {
  if (!token || !registro) {
    return;
  }

  const infoGrupo = document.getElementById('infoGrupo');
  const estadoCalif = document.getElementById('estadocalif');
  const bodyCalif = document.getElementById('bodyCalificaciones');

  try {
    const respuesta = await fetch(`/ceti/alumnos/${registro}/calificaciones`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await respuesta.json();

    if (respuesta.status === 403) {
      console.log('Token expirado');
      localStorage.removeItem('token');
      localStorage.removeItem('registroAlumno');
      window.location.href = '../';
      return;
    }

    if (!respuesta.ok) {
      estadoCalif.textContent = data.mensaje || 'No se pudieron cargar las calificaciones.';
      return;
    }

    infoGrupo.textContent = `Grupo: ${data.grupo || 'Sin asignar'}`;

    const lista = data.calificaciones || [];
    if (lista.length === 0) {
      estadoCalif.textContent = 'No hay calificaciones registradas para este alumno.';
      return;
    }

    estadoCalif.textContent = '';
    pintarCalif(lista, bodyCalif);
  } catch (error) {
    console.error('Error al cargar calificaciones:', error);
    estadoCalif.textContent = 'Error de conexión al obtener las calificaciones.';
  }
}

document.addEventListener('DOMContentLoaded', cargarCalif);