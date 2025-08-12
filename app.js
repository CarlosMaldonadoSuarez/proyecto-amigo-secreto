//Declaramos un Array
let amigos = [];
//Para ir guardando los nombres que quedan disponibles
let amigosDisponibles = [];

//Función para controlar el ingreso de amigos
function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    if (nombre === "") {
        alert("⚠️ Debes ingresar un nombre válido.");
        return;
    }

    amigos.push(nombre);
    //Agregamos los amigos disponibles
    amigosDisponibles.push(nombre);
    input.value = "";
    mostrarLista();
    //cursor queda en la casilla de ingreso
    input.focus();
}

//Función para mostrar la lista de amigos
function mostrarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach(amigo => {
        let li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// Función para interactuar con el botón y sortear amigos con cuenta regresiva
function sortearAmigo() {
    if (amigosDisponibles.length === 0) {
        alert("⚠️ No hay nombres para sortear o ya se han sorteado todos.");
        return;
    }

    let resultado = document.getElementById("resultado");
    let cuenta = 3; // Empieza desde 3

    resultado.textContent = cuenta; // Mostrar primer número

    let intervalo = setInterval(() => {
        cuenta--;
        if (cuenta > 0) {
            resultado.textContent = cuenta;
        } else {
            clearInterval(intervalo);

            // Elegir amigo aleatorio
            let indiceAleatorio = Math.floor(Math.random() * amigosDisponibles.length);
            let amigoSecreto = amigosDisponibles[indiceAleatorio];

            // Mostrar resultado final
            resultado.textContent = `🎁 Tu amigo secreto es: ${amigoSecreto}`;

            // Eliminarlo de la lista disponible
            amigosDisponibles.splice(indiceAleatorio, 1);

            //Lanzar fuegos artificiales
            lanzarFuegosArtificiales();

            // ⏳ Ocultar el resultado después de 5 segundos
            setTimeout(() => {
                resultado.textContent = ""; // Borra el nombre del amigo secreto
            }, 5000);
        }
    }, 1000); // Cada segundo

}


function lanzarFuegosArtificiales() {
    let duration = 3 * 1000; // 3 segundos
    let animationEnd = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 4,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
        });
        confetti({
            particleCount: 4,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });

        if (Date.now() < animationEnd) {
            requestAnimationFrame(frame);
        }
    })();
}

