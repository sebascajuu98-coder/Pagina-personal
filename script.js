const texto = document.getElementById('texto');
const boton = document.getElementById('boton');
let oscuro = false;

boton.addEventListener('click', () => {
    oscuro = !oscuro;
    document.body.classList.toggle('modo-oscuro', oscuro);

    if (oscuro) {
        texto.textContent = 'Modo oscuro activado 🌙';
        boton.textContent = 'Desactivar modo oscuro';
    } else {
        texto.textContent = 'Bienvenido';
        boton.textContent = 'Activar modo oscuro';
    }
});