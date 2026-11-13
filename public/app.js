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
    const respuesta = await fetch(`/ceti/alumnos/${registro}`);

    if (!respuesta.ok) {
      const errorData = await respuesta.json();
      throw new Error(errorData.mensaje || "Alumno no encontrado");
    }

    const alumno = await respuesta.json();
    console.log("Datos del backend:", alumno.registro);

    try {
      if (contraseña == alumno.password) {
        console.log("Contraseña correcta");
        window.location.href = './main/index.html';
      } else {
        alert("Contraseña incorrecta");
        throw new Error("Contraseña incorrecta");
      }

    } catch (error) {
      console.error(error);
    }

  } catch (error) {
    console.error("Error en la petición:", error);
  }

});