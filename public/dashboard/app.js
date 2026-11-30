const token = localStorage.getItem('token');
const registro = localStorage.getItem('registroAlumno');

const btnEditar = document.getElementById('btnEditar');
const modalEditarBanner = document.getElementById('modalEditarBanner');
const formEditarBanner = document.getElementById('formEditarBanner');
const inputFotoBanner = document.getElementById('inputFotoBanner');
const previewBannerImg = document.getElementById('previewBannerImg');
const cancelarEditarBanner = document.getElementById('cancelarEditarBanner');
const guardarEditarBanner = document.getElementById('guardarEditarBanner');

const mainBanner = document.querySelector('section.banner-content');
const BANNER_DEFAULT = '../img/alumnos/banner/bannerDefault.jpg';

let bannerUrl = BANNER_DEFAULT;
let urlTemp = null;

function ponerBanner(urlImagen) {
    bannerUrl = urlImagen;
    if (mainBanner) {
        mainBanner.style.backgroundImage = `url("${urlImagen}")`;
    }
}

function limpiarUrlTemp() {
    if (urlTemp) {
        URL.revokeObjectURL(urlTemp);
        urlTemp = null;
    }
}

if (!token) {
    console.log("No hay token")
    window.location.href = '../';
}

btnEditar?.addEventListener('click', () => {
    formEditarBanner?.reset();
    limpiarUrlTemp();
    if (previewBannerImg) {
        previewBannerImg.src = bannerUrl;
    }
    modalEditarBanner?.classList.add('activo');
});

function cerrarModalBanner() {
    limpiarUrlTemp();
    modalEditarBanner?.classList.remove('activo');
}

cancelarEditarBanner?.addEventListener('click', cerrarModalBanner);
modalEditarBanner?.addEventListener('click', (e) => {
    if (e.target === modalEditarBanner) cerrarModalBanner();
});

inputFotoBanner?.addEventListener('change', () => {
    const archivo = inputFotoBanner.files?.[0];
    limpiarUrlTemp();

    if (!archivo) {
        if (previewBannerImg) previewBannerImg.src = bannerUrl;
        return;
    }

    urlTemp = URL.createObjectURL(archivo);
    if (previewBannerImg) previewBannerImg.src = urlTemp;
});

formEditarBanner?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const archivo = inputFotoBanner?.files?.[0];
    if (!archivo) return;

    const formData = new FormData();
    formData.append('banner', archivo);

    guardarEditarBanner.disabled = true;

    try {
        const respuesta = await fetch(`/ceti/alumnos/${registro}/banner`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: formData
        });

        const data = await respuesta.json();

        if (respuesta.ok && data.banner) {
            ponerBanner(`../img/alumnos/banner/${data.banner}?v=${Date.now()}`);
            cerrarModalBanner();
        } else {
            alert(data.mensaje || 'No se pudo actualizar el banner.');
        }
    } catch (error) {
        console.error('Error al subir banner:', error);
        alert('Error de conexión con el servidor.');
    } finally {
        guardarEditarBanner.disabled = false;
    }
});

async function obtenerDatosProtegidos() {
    try {
        const respuesta = await fetch(`/ceti/alumnos/${registro}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.status === 401 || respuesta.status === 403) {
            alert('Tu sesión ha expirado o no tienes permisos');
            localStorage.removeItem('token');
            localStorage.removeItem('registroAlumno');
            window.location.href = '/login.html';
            return;
        }

        const data = await respuesta.json();
        console.log('Datos protegidos obtenidos:', data);

        if (!respuesta.ok) {
            document.getElementById('nombreUser').textContent = data.mensaje || "Error al obtener datos";
            return;
        }

        const fotoUser = document.getElementById('fotoUser');
        fotoUser.onerror = () => {
            fotoUser.onerror = null;
            fotoUser.src = '../img/alumnos/avatarDefault.png';
        };

        const nombreCompleto = `${data.nombre} ${data.apellido}`;

        document.getElementById('nombreUser').textContent = nombreCompleto;
        document.getElementById('registroUser').textContent = data.registro;
        if (data.avatar) {
            fotoUser.src = `../img/alumnos/${data.avatar}`
        } else {
            fotoUser.src = '../img/alumnos/avatarDefault.png';
        }

        ponerBanner(
            data.banner
                ? `../img/alumnos/banner/${data.banner}`
                : BANNER_DEFAULT
        );

        document.getElementById('grupoUser').textContent = data.grupo || '--';
        document.getElementById('carreraUser').textContent = data.carrera || '--';
        document.getElementById('nivelUser').textContent = data.nivel || '--';
        document.getElementById('estadoUser').textContent = data.estado || '--';
        document.getElementById('turnoUser').textContent = data.turno || '--';
        document.getElementById('creditosUser').textContent = data.creditos || '0%';
        document.getElementById('promedioUser').textContent = data.promedio || 'NR';

    } catch (error) {
        console.error('Error al obtener datos protegidos:', error);
    }
}

function crearAvisos(avisos, bodyAviso) {

    bodyAviso.innerHTML = '';

    avisos.forEach((aviso) => {
        const tituloAviso = document.createElement('h3');
        const cuerpoAviso = document.createElement('p');

        tituloAviso.textContent = aviso.titulo || 'Sin Titulo';
        cuerpoAviso.textContent = aviso.cuerpo || 'Sin Cuerpo';

        bodyAviso.appendChild(tituloAviso);
        bodyAviso.appendChild(cuerpoAviso);
    });
}

async function cargarAvisos() {
    const aviso = document.getElementById('aviso');

    try {
        const respuesta = await fetch(`/ceti/alumnos/${registro}/avisos`, {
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
            return;
        }
        if (!data.listaAvisos || data.listaAvisos.length === 0) {
            return;
        }
        crearAvisos(data.listaAvisos, aviso);
    } catch (error) {
        console.error('Error al cargar los avisos: ', error);
    }
}

document.addEventListener('DOMContentLoaded', cargarAvisos);
obtenerDatosProtegidos();