const btnRecover = document.getElementById('btnRecover');
const formReg = document.getElementById('reg');

const modalError = document.getElementById('modalError');
const mensajeError = document.getElementById('mensajeError');
const cerrarError = document.getElementById('cerrarError');

function mostrarError(mensaje){
  if(!modalError) return;

  if(mensajeError && mensaje){
      mensajeError.textContent = mensaje;
  }

  modalError.classList.add('activo');
}

function ocultarRecover(){
  modalError?.classList.remove('activo');
}

cerrarError?.addEventListener('click', ocultarRecover);
modalError?.addEventListener('click', (e) => {
  if(e.target === modalError){
    ocultarRecover();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalError?.classList.contains('activo')) {
    ocultarRecover();
  }
});


btnRecover.addEventListener('click', async () => {
  const registro = formReg.value;

  if (!registro) {
    mostrarError('Por favor ingresa tu registro');
    formReg.focus();
    return;
  }

  const payload = {
    to: `a${registro}@ceti.mx`,
    subject: "Recuperacion de Contraseña - EsColomos ReBorn"
  };

  try {
    const respuesta = await fetch('/ceti/alumnos/mail', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await respuesta.json();
    
    if (respuesta.ok) {
      //alert("¡Correo enviado correctamente!");
      mostrarError('¡Correo enviado correctamente!');
      console.log("Respuesta del servidor:", data);
      localStorage.setItem('registroAlumnoNuevaContraseñaVerfiificacion', registro); 
    } else {
      mostrarError('Hubo un error: ' + (data.message || 'No se pudo enviar el correo.'));
    }
  } catch (error) {
    mostrarError('Error de red o conexión fallida');
    console.error("Error de red o conexión fallida:", error);
  }

});