const btnIngresar = document.getElementById('btnLogin');
const formReg = document.getElementById('reg');
const formPass = document.getElementById('pass');

function login() {
    const textoIngresado = formReg.value;
  
  console.log("El texto es:", textoIngresado);
}

btnIngresar.addEventListener('click', login);