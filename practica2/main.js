var lienzo = document.getElementById("miLienzo");
var pincel = lienzo.getContext("2d");

var ojoX = 200; //Posicion en X
var ojoY = 150; //Posicion en Y

//funcion principal 
function dibujar(mouseX, mouseY){
    pincel.clearRect(0, 0, lienzo.width, lienzo.height); //borrar

    pincel.fillStyle = "rgb(255, 255, 255)"; //modelo RGB

    pincel.beginPath();
    pincel.arc(ojoX, ojoY, 50, 0, Math.PI * 2);
    pincel.fill();

    //mover el curso
    var angulo = Math.atan2(mouseY - ojoY, mouseX - ojoX);
    var pupilaX = ojoX + Math.cos(angulo) * 20;
    var pupilaY = ojoY + Math.sin(angulo) * 20;

    //dinujar el iris
    pincel.fillStyle="rgb(0, 255, 100)"
    pincel.beginPath();
    pincel.arc(pupilaX, pupilaY, 22, 0, Math.PI * 2);
    pincel.fill();

    //dibujar el centro
        pincel.fillStyle="rgb(0, 0, 0)"
    pincel.beginPath();
    pincel.arc(pupilaX, pupilaY, 10, 0, Math.PI * 2);
    pincel.fill();

};

//interracion y eventos
lienzo.onmousemove = function(eventos){
    var rect = lienzo.getBoundingClientRect();
    var mouseX = eventos.clientX - rect.left;
    var mouseY = eventos.clientY - rect.top;

    //nuevas posiciones al cursor 
    dibujar(mouseX, mouseY);   
};

//activar la funcion al recargar 
dibujar(200, 150);

