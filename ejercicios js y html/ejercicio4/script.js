let boton = document.getElementById("btn");
let resultado =document.getElementById("resultado");
let contador = 0;

boton.addEventListener("click", function(){
    contador = contador + 1;

    resultado.textContent= "clicks: " + contador;

});