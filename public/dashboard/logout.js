document.addEventListener('DOMContentLoaded', () => {
    const btnLogout = document.getElementById('btnLogout');
    const modalLogout = document.getElementById('modalLogout');
    const cancelLogout = document.getElementById('cancelLogout');
    const confirmLogout = document.getElementById('confirmLogout');

    if(!btnLogout || !modalLogout) return;

    const cerrarModal = () => {
        modalLogout.classList.remove('activo');
    }

    btnLogout.addEventListener('click', () => {
        modalLogout.classList.add('activo');
    });

    cancelLogout?.addEventListener('click', cerrarModal);

    modalLogout.addEventListener('click', (e) =>{
        if(e.target === modalLogout){
            cerrarModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if(e.key === 'Escape' && modalLogout.classList.contains('activo')){
            cerrarModal();
        }
    });

    confirmLogout?.addEventListener('click', () =>{
        localStorage.removeItem('token');
        localStorage.removeItem('registroAlumno');
        window.location.href = '../';
    });

});