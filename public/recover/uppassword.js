const btnRecover = document.getElementById('btnRecover');
const formPass = document.getElementById('pass');
const formVerPass = document.getElementById('verPass');
const registro = localStorage.getItem('registroAlumnoNuevaContraseñaVerfiificacion');


const modalError = document.getElementById('modalError');
const mensajeError = document.getElementById('mensajeError');
const cerrarError = document.getElementById('cerrarError');

let redirigirAlCerrar = false;

function mostrarError(mensaje, redirigir=false){
  if(!modalError) return;

  redirigirAlCerrar = redirigir;

  if(mensajeError && mensaje){
      mensajeError.textContent = mensaje;
  }

  modalError.classList.add('activo');
}

function ocultarRecover(){
  modalError?.classList.remove('activo');
  if (redirigirAlCerrar) {
    redirigirAlCerrar = false;
    window.location.href = '../';
  }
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
  const password = formPass.value;
  const newPassword = formVerPass.value;

  if (!registro) {
    window.location.href = '../';
    return;
  } else if (!password) {
    mostrarError('Por favor ingresa la nueva contraseña.');
    formPass.focus();
    //alert("Por favor ingresa la nueva contraseña");
    return;
  } else if (!newPassword) {
    mostrarError('Por favor ingresa la nueva contraseña.');
    formVerPass.focus();
    //alert("Por favor vuelve a ingresar la nueva contraseña");
    return;
  } else if (password != newPassword) {
    mostrarError('Las contraseña no coinciden.');
    //alert("Las contraseñas no coinciden");
    return;
  }

  const payload = {
    password: newPassword
  };

  try {
    const respuesta = await fetch(`/ceti/alumnos/${registro}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await respuesta.json();

    if (respuesta.ok) {
      console.log("Actualización exitosa:", data);
      mostrarError('Tu contraseña ha sido actualizada.', true);
      //alert("Tu contraseña ha sido actualizada.");
      localStorage.removeItem('registroAlumnoNuevaContraseñaVerfiificacion');
      //window.location.href = '../';
    } else {
      console.error("Error en la actualización:", data.message);
      mostrarError(data.message || 'Hubo un problema al actualizar la contraseña.');
      //alert("Hubo un problema al actualizar la contraseña.");
      localStorage.removeItem('registroAlumnoNuevaContraseñaVerfiificacion'); 
    }
  } catch (error) {
    console.error("Error de red o conexión fallida:", error);
    mostrarError('Error de conexión con el servidor.');
  }

});