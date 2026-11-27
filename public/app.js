const btnIngresar = document.getElementById('btnLogin');
const formReg = document.getElementById('reg');
const formPass = document.getElementById('pass');

const modalErrorLogin = document.getElementById('modalErrorLogin');
const mensajeError = document.getElementById('mensajeError');
const cerrarErrorLogin = document.getElementById('cerrarErrorLogin');

function mostrarError(mensaje){
  if(!modalErrorLogin) return;

  if(mensajeError && mensaje){
      mensajeError.textContent = mensaje;
  }

  modalErrorLogin.classList.add('activo');
}

function ocultarLogin(){
  modalErrorLogin?.classList.remove('activo');
}

cerrarErrorLogin?.addEventListener('click', ocultarLogin);
modalErrorLogin?.addEventListener('click', (e) => {
  if(e.target === modalErrorLogin){
    ocultarLogin();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalErrorLogin?.classList.contains('activo')) {
    ocultarLogin();
  }
});


btnIngresar.addEventListener('click', async () => {
  const registro = formReg.value;
  const contraseña = formPass.value;

  if (!registro) {
    mostrarError('Por favor ingresa tu registro.');
    formReg.focus();
    return;
  }
  if (!contraseña) {
    mostrarError('Por favor ingresa tu contraseña.');
    formPass.focus();
    return;
  }


  try {
    const respuesta = await fetch('/ceti/alumnos/auth', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ registro, contraseña })
    });

    const data = await respuesta.json();

    if (respuesta.ok) {
      console.log('Login exitoso:', data);
      localStorage.setItem('token', data.token);
      localStorage.setItem('registroAlumno', data.alumno.registro); 
      window.location.href = './dashboard/dashboard.html';
    } else {
      mostrarError(data.mensaje || 'Registro o contraseña incorrectos.');
    }

  } catch (error) {
    mostrarError('Error de conexión con el servidor');
    console.error('Error:', error);
  }

});