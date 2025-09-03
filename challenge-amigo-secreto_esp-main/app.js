/*
Por Emilio Zúñiga Arreguín
*/
let amigos = [];

function asignarTextoElemento(selector, texto) {
  let elementoHTML = document.querySelector(selector);
  if (elementoHTML) {
    elementoHTML.innerHTML = texto;
  }
}

function limpiarCaja() {
  let valorCaja = document.querySelector('#amigo');
  if (valorCaja) {
    valorCaja.value = '';
  }
}

function amigoSecretoLista() {
  let lista = document.querySelector('#listaAmigos');
  lista.innerHTML = "";

  for (let i = 0; i < amigos.length; i++) {
    lista.innerHTML += "<li>" + amigos[i] + "</li>";
  }
}

function agregarAmigo() {
  let input = document.querySelector('#amigo');
  let nombre = input.value; 

  if (nombre === "") {
    asignarTextoElemento('#resultado', "<li>Porfavor, escribe un nombre</li>");
    return;
  }

  amigos.push(nombre);
  amigoSecretoLista();
  limpiarCaja();
  asignarTextoElemento('#resultado', ""); 
}
/*
function enterAgregar(e) {
  if (e && e.keyCode === 13) { 
    agregarAmigo();
  }
}
*/

function sortearAmigo() {
  asignarTextoElemento('#resultado', "");

  if (amigos.length === 0) {
    asignarTextoElemento('#resultado', "<li>No hay amigos.</li>");
    return;
  }

  let indice = Math.floor(Math.random() * amigos.length);
  let elegido = amigos[indice];


//evitar mismo elegigo
  amigos.splice(indice, 1);

  asignarTextoElemento('#resultado', "<li> ¡¡¡¡Tu amigo secreto es: <strong>" + elegido + "!!!!</strong></li>");
  amigoSecretoLista();
}
//Reinicio con boton
function reiniciarTodo() {
  amigos = [];                 
  asignarTextoElemento('#listaAmigos', ""); 
  asignarTextoElemento('#resultado', "");  
  limpiarCaja();                            
  let input = document.querySelector('#amigo');
  if (input) { input.focus(); }
}
