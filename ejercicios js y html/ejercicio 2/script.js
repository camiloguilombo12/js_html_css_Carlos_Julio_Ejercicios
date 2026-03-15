let num1 = document.getElementById("numero1");
let num2 = document.getElementById("numero2");
let boton = document.getElementById("btnSuma");
let resultado = document.getElementById("resultado")

boton.addEventListener("click", function() {

    let valor1 = Number(num1.value);
    let valor2 = Number(num2.value);

    let suma = valor1 + valor2;
    resultado.textContent = "el resultado de la suma es: " + suma;

});