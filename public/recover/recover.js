const btnRecover = document.getElementById('btnRecover');
const formReg = document.getElementById('reg');

btnRecover.addEventListener('click', async () => {
  const registro = formReg.value;

  if (!registro) {
    alert("Por favor ingresa un registro");
    return;
  }

  const payload = {
    to: `a${registro}@ceti.mx`,
    subject: "Hola desde la web"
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
      alert("¡Correo enviado correctamente!");
      console.log("Respuesta del servidor:", data);
      localStorage.setItem('registroAlumnoNuevaContraseñaVerfiificacion', registro); 
    } else {
      alert("Hubo un error: " + data.message);
    }
  } catch (error) {
    console.error("Error de red o conexión fallida:", error);
  }

});