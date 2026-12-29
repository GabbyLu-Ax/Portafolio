// Botones para copiar los datos de contacto
const botones = document.querySelectorAll('button');

botones.forEach(function (boton) {
    boton.addEventListener('click', function () {
        // Busca el dato que está en la misma fila del botón
        const dato = boton.parentElement.querySelector('.dato');

        navigator.clipboard.writeText(dato.textContent)
            .then(function () {
                boton.textContent = 'Copiado';
            })
            .catch(function () {
                alert('No se pudo copiar. Selecciona el texto a mano.');
            });
    });
});
