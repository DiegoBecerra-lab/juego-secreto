function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML=texto;
    return;
}
function verificarIntento(){
    let numeroDeUsuario=parseInt(document.getElementById('valorUsuario').value);
    if (numeroDeUsuario===numeroSecreto){
        asignarTextoElemento("p", `Acertaste el número en ${numeroIntentos} ${(numeroIntentos===1) ? 'intento' : 'intentos'}`);
        document.getElementById("reiniciar").removeAttribute('disabled');
    }
    else{
        limpiarCaja();
        if (numeroSecreto>numeroDeUsuario){
            asignarTextoElemento("p", `El número secreto es mayor a ${numeroDeUsuario}`);
        }
        else{
            asignarTextoElemento("p", `El número secreto es menor a ${numeroDeUsuario}`);
        }
        numeroIntentos++;
    }
    return;
}
function generarNumeroSecreto(intento){
    let numeroGenerado=0;
    while (numeroGenerado<numeroMinimo) 
        numeroGenerado=Math.floor(Math.random()*numeroMaximo)+1;
    if (intento>numeroMaximo-numeroMinimo){
        asignarTextoElemento('p', 'Ya adivinaste todos los números de dicho rango');
        return;
    }
    if (listaNumerosSorteados.includes(numeroGenerado)){
        return numeroGenerado=generarNumeroSecreto(i+1);
    }
    else{
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
}
function limpiarCaja(){
    let valorCaja=document.querySelector('#valorUsuario');
    valorCaja.value='';
    return;
}
function darCondicionesIniciales(){
    asignarTextoElemento("h1", "Juego del número secreto");
    numeroMinimo=prompt("¿Cuál será el número mínimo?");
    numeroMaximo=prompt("¿Cuál será el número máximo?");
    asignarTextoElemento("p", `Indica un número del ${numeroMinimo} al ${numeroMaximo}`);
    numeroSecreto=generarNumeroSecreto(1);
    numeroIntentos=1;
    console.log(numeroSecreto);
    return;
}
function reiniciarJuego(){
    limpiarCaja();
    darCondicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled', true);
    return;
}
let numeroSecreto;
let numeroIntentos;
let listaNumerosSorteados=[];
let numeroMaximo;
let numeroMinimo;
darCondicionesIniciales();
