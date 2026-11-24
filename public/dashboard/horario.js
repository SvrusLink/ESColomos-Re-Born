const token = localStorage.getItem('token');
const registro = localStorage.getItem('registroAlumno');


if (!token) {
  window.location.href = '../';
  console.log("No hay token")
}

const DIAS = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];

const horasFijas = [
  { inicio: '07:00', fin: '07:50', label: '7:00 - 7:50' },
  { inicio: '07:50', fin: '08:40', label: '7:50 - 8:40' },
  { inicio: '08:40', fin: '09:30', label: '8:40 - 9:30' },
  { inicio: '09:30', fin: '10:20', label: '9:30 - 10:20' },
  { inicio: '10:20', fin: '11:10', label: '10:20 - 11:10' },
  { inicio: '11:10', fin: '12:00', label: '11:10 - 12:00' },
  { inicio: '12:00', fin: '12:50', label: '12:00 - 12:50' },
  { inicio: '12:50', fin: '13:40', label: '12:50 - 13:40' },
  { inicio: '13:40', fin: '14:30', label: '13:40 - 14:30' }
]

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

function horaToMinutos(horaTxt) {
  const clean = recortarHora(horaTxt);
  const [horas, minutos] = clean.split(':').map(Number);

  if(Number.isNaN(horas) || Number.isNaN(minutos)) {
    return -1;
  }

  return horas * 60 + minutos;
}

function clasePorModulo(clase, modulo) {
  const inicioClase = horaToMinutos(clase.hora_inicio);
  const finClase = horaToMinutos(clase.hora_salida);
  const inicioModulo = horaToMinutos(modulo.inicio);
  const finModulo = horaToMinutos(modulo.fin);

  if (inicioClase === -1) return false;

  if (finClase === -1) {
    return inicioClase === inicioModulo;
  }

  return inicioClase < finModulo && finClase > inicioModulo;
}

function crearHorario(clases, bodyHorario) {
  bodyHorario.innerHTML = '';
  horasFijas.forEach((modulo) => {
    const fila = document.createElement('tr');
    const celdaHora = document.createElement('th');

    celdaHora.scope = 'row';
    celdaHora.className = 'col-hora';
    celdaHora.textContent = modulo.label;
    fila.appendChild(celdaHora);

    DIAS.forEach((dia) => {
      const celda = document.createElement('td');
      const clase = clases.find((c) => normalizarDia(c.dia) === dia && clasePorModulo(c, modulo));

      if(clase){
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