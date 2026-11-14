const btnIngresar = document.getElementById('btnLogin');
const formReg = document.getElementById('reg');
const formPass = document.getElementById('pass');

btnIngresar.addEventListener('click', async () => {
  const registro = formReg.value;
  const contraseña = formPass.value;

  if (!registro) {
    alert("Por favor ingresa un registro");
    return;
  }
  if (!contraseña) {
    alert("Por favor ingresa tu contraseña");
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
      alert('Error: ' + data.mensaje);
    }

  } catch (error) {
    console.error('Error:', error);
  }

});