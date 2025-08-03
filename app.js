let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemnto(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    //console.log(typeof(numeroSecreto))
    console.log(numeroSecreto);
//console.log(typeof(numeroDeUsuario)); //para ver que tipo es el numerDeUsuario
    //console.log(numeroDeUsuario);


    console.log(numeroDeUsuario === numeroSecreto);
    //el getElementById es para obtener un elemento por el Id
    //alert("¡Has hecho clic en el botón de intentar!");

    console.log(intentos);
    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemnto('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //El usuario no acertó
        if ( numeroDeUsuario > numeroSecreto) {
            asignarTextoElemnto('p', 'El número secreto es menor');
        } else {
            asignarTextoElemnto('p', 'El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
        
    }
    return;
}

// función que limpie
function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
    //let valorCaja = document.querySelector('#valorUsuario');
    //valorCaja.value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*10)+1;
    //Si el número generado está en incluido en la lista

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //si ya sorteamos todos los números
    if (listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemnto('p', 'Ya se sortearon todos los números')
    } else {

        if (listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}
    


function condicionesIniciales() {
    asignarTextoElemnto('h1', 'Juego del número secreto');
    asignarTextoElemnto('p', `Indica un número entre 1 y ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalo de números
    //Generar el número aleatorio
    //Inicializar el número de intentos
    condicionesIniciales();
    //Deshabilitar el botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');
   
}

condicionesIniciales();

