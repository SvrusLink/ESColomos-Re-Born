const btnRecover = document.getElementById('btnRecover');
const formPass = document.getElementById('pass');
const formVerPass = document.getElementById('verPass');
const registro = localStorage.getItem('registroAlumnoNuevaContraseñaVerfiificacion');

btnRecover.addEventListener('click', async () => {
  const password = formPass.value;
  const newPassword = formVerPass.value;

  if (!registro) {
    window.location.href = '../';
  } else if (!password) {
    alert("Por favor ingresa la nueva contraseña");
    return;
  } else if (!newPassword) {
    alert("Por favor vuelve a ingresar la nueva contraseña");
    return;
  } else if (password != newPassword) {
    alert("Las contraseñas no coinciden");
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
      alert("Tu contraseña ha sido actualizada.");
      localStorage.removeItem('registroAlumnoNuevaContraseñaVerfiificacion');
      window.location.href = '../';
    } else {
      console.error("Error en la actualización:", data.message);
      alert("Hubo un problema al actualizar la contraseña.");
      localStorage.removeItem('registroAlumnoNuevaContraseñaVerfiificacion'); 
    }
  } catch (error) {
    console.error("Error de red o conexión fallida:", error);
  }

});