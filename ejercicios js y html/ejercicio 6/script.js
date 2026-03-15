let name = document.getElementById("inNombre");
let email = document.getElementById("inCorreo");
let age = document.getElementById("inEdad");
let boton = document.getElementById("btn");
let resultado = document.getElementById("resultado");

boton.addEventListener("click", function(){
    event.preventDefault();

    let infName = name.value;
    let infEmail = email.value;
    let infAge = age.value;

    if(infName==="" || infEmail==="" || infAge===""){
        resultado.innerText = "DEBES COMPLETAR TODOS LOS CAMPOS!"
    }
    else{
        resultado.innerHTML = "Name: " +infName + "<br> Email: " +infEmail + "<br> Age: " +infAge;   
        }

});