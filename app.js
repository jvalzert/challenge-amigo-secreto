let listaAmigos = [];

function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    if (nombre === '' || listaAmigos.includes(nombre)) {
        input.value = ''; // Si está vacío o es un nombre duplicado, no hace nada
        return;
    }

    listaAmigos.push(nombre);

    // Crear un nuevo <div> para el nombre
    const div = document.createElement('div');
    div.textContent = nombre;

    // Posición aleatoria de los nombres
    div.style.position = 'absolute';
    div.style.left = `${Math.floor(Math.random() * (window.innerWidth - 100))}px`;  // Posición horizontal aleatoria
    div.style.top = `${Math.floor(Math.random() * (window.innerHeight - 200)) + 200}px`;  // Posición vertical aleatoria

    // Añadirlo a la lista
    document.getElementById('listaAmigos').appendChild(div);

    // Hacer fade in después de agregarlo
    setTimeout(() => {
        div.style.opacity = '1';
    }, 50);

    // Limpiar el input
    input.value = '';
}

function sortearAmigo() {
    // Seleccionamos el nombre del amigo secreto de la lista
    const index = Math.floor(Math.random() * listaAmigos.length);
    const amigoSecreto = listaAmigos[index];

    // Mostrar el nombre del amigo secreto en rojo y negritas
    const resultado = document.createElement('div');
    resultado.classList.add('result-list');
    resultado.textContent = `¡Tu amigo secreto es: ${amigoSecreto}!`;

    // Mostrar el resultado en el centro de la pantalla
    const resultadoContainer = document.getElementById('listaAmigos');
    resultadoContainer.innerHTML = '';  // Limpiar la lista de nombres
    resultadoContainer.appendChild(resultado);

    // Aplicar el fade in y estilo especial (rojo y negritas) al nombre del amigo secreto
    const divs = document.querySelectorAll('#listaAmigos div');
    divs.forEach((div) => {
        div.style.opacity = '0';  // Hacer que todos los nombres desaparezcan (fade out)
    });

    // Esperar un tiempo antes de mostrar al amigo secreto en rojo
    setTimeout(() => {
        resultado.style.opacity = '1';  // Fade in del amigo secreto
        resultado.style.color = 'red';
        resultado.style.fontWeight = 'bold';
    }, 500);

    // Cambiar el botón de "¿Quién será?" a "Reiniciar juego"
    const boton = document.querySelector('.button-draw');
    boton.textContent = 'Reiniciar juego';
    boton.onclick = reiniciarJuego;
}

function reiniciarJuego() {
    // Limpiar la lista de nombres y restablecer el botón
    document.getElementById('listaAmigos').innerHTML = '';
    const boton = document.querySelector('.button-draw');
    boton.textContent = '¿Quién será?';
    boton.onclick = sortearAmigo;
    listaAmigos = []; // Vaciar la lista
}
