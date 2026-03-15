let input = document.getElementById("tarea");
let boton = document.getElementById("btnTarea");
let lista = document.getElementById("lista");

boton.addEventListener("click", function(){
    let texto = input.value;

    let tareaLista = document.createElement("li");
    let btnEliminar = document.createElement("button");
    btnEliminar.id="eliminar"
    btnEliminar.innerText ="DELETE";

    tareaLista.innerHTML = texto + " ";

    btnEliminar.addEventListener("click", function(){
    tareaLista.remove();
    
});

    tareaLista.appendChild(btnEliminar);
    tareaLista.appendChild(document.createElement("p"));
    lista.appendChild(tareaLista);
    input.value="";

});


