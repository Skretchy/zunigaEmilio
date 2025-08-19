let numeroSecreto;  
let intentos;        
let listaNumerosSorteados = [];
numeroMaximo =10;

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    if (Number.isNaN(numeroDeUsuario)) {
        asignarTextoElemento('p', 'Ingresa un número válido.');
        return;
    }

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `¡ACERTASTE EN ${intentos} ${(intentos === 1) ? 'VEZ' : 'VECES'}!`);
        document.querySelector('#reiniciar').removeAttribute('disabled');
    } else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento("p", 'Elegiste un número mayor al número secreto');
        } else {
            asignarTextoElemento("p", 'Elegiste un número menor al número secreto');
        }
        intentos++;
        limpiarCaja();
    }
}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}.`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function limpiarCaja() {
    let valorCaja = document.querySelector('#valorUsuario');
    valorCaja.value = '';
}

function reiniciarJuego(){
    limpiarCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

condicionesIniciales();

function generarNumeroSecreto() {

    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    if (listaNumerosSorteados.length == numeroMaximo) {

    }else {

        if (listaNumerosSorteados.includes(numeroGenerado)) {
            asignarTextoElemento("p", 'Se ha llegado al límite de numeros secretos');
            return generarNumeroSecreto();
     }
        else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado
     }
    }
}
