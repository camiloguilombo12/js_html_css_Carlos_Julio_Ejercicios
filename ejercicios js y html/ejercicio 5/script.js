let input = document.getElementById("tarea");
let boton = document.getElementById("btnTarea");
let lista = document.getElementById("lista");

boton.addEventListener("click", function(){
    let texto = input.value;

    let tareaLista = document.createElement("li");

    tareaLista.textContent = texto;

    lista.appendChild(tareaLista);

    input.value="";

});
