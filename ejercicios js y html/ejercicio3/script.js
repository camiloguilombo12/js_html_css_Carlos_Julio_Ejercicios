let botonR = document.getElementById("btn1")
let botonA = document.getElementById("btn2")
let botonV = document.getElementById("btn3")

botonR.addEventListener("click", function(){
    document.body.style.backgroundColor = "Red";
});

botonA.addEventListener("click", function(){
    document.body.style.backgroundColor = "Blue";
});

botonV.addEventListener("click", function(){
    document.body.style.backgroundColor = "green";
});