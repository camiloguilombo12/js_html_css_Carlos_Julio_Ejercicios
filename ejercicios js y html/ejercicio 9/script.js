let contador = document.getElementById("contador");

let btnIniciar = document.getElementById("iniciar");
let btnDetener = document.getElementById("detener");
let btnReiniciar = document.getElementById("reiniciar");

let segundos = 0;
let intervalo;

btnIniciar.addEventListener("click", function(){

    intervalo = setInterval(function(){

        segundos++;

        contador.innerText = segundos;

    }, 1000);

});

btnDetener.addEventListener("click", function(){

    clearInterval(intervalo);

});

btnReiniciar.addEventListener("click", function(){

    clearInterval(intervalo);

    segundos = 0;

    contador.innerText = segundos;

});