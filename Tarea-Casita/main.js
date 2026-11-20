//concetar en canvas de html
var lienzo = document.getElementById("miLienzo");

//dibujar en 2d
var pincel = lienzo.getContext("2d");

// color del relleno
pincel.fillStyle = "red";

//parametros (X,Y, ANCHO, ALTO)
pincel.fillRect(235,220,110,110);

//contorno
pincel.strokeStyle = "black"
pincel.lineWidth = 4;
pincel.strokeRect(235,220,110,110)

//-------Triangulo---------
pincel.fillStyle = "blue";

pincel.moveTo(290,120);
pincel.lineTo(380,220);
pincel.lineTo(200,220);
pincel.closePath();

pincel.fill();

pincel.strokeStyle = "black";
pincel.lineWidth = 4;
pincel.stroke();

//---------Rectangulo puerta
pincel.fillStyle = "skyblue";

pincel.fillRect(290,265,35,65);
pincel.strokeStyle = "black"
pincel.lineWidth = 4;
pincel.strokeRect(290,265,35,65)

//--------Circulo-----------
pincel.fillStyle ="yellow"

pincel.beginPath();

//
pincel.arc(140,80,50,0,2 * Math.PI);
pincel.fill();

pincel.strokeStyle = "black"
pincel.lineWidth = 4;
pincel.stroke();

//--------ANIMACION DEL CIRCULO PEQUEÑO-----------

var ojoX = 140;
var ojoY = 80;

function dibujar(mouseX, mouseY){
    pincel.clearRect(0, 0, lienzo.width, lienzo.height);

    pincel.fillStyle = "red";
    pincel.fillRect(235,220,110,110);
    pincel.strokeStyle = "black"
    pincel.lineWidth = 4;
    pincel.strokeRect(235,220,110,110)

    pincel.fillStyle = "blue";
    pincel.beginPath();
    pincel.moveTo(290,120);
    pincel.lineTo(380,220);
    pincel.lineTo(200,220);
    pincel.closePath();
    pincel.fill();
    pincel.strokeStyle = "black";
    pincel.lineWidth = 4;
    pincel.stroke();

    pincel.fillStyle = "skyblue";
    pincel.fillRect(290,265,35,65);
    pincel.strokeStyle = "black"
    pincel.lineWidth = 4;
    pincel.strokeRect(290,265,35,65)

    pincel.fillStyle ="yellow"
    pincel.beginPath();
    pincel.arc(140,80,50,0,2 * Math.PI);
    pincel.fill();
    pincel.strokeStyle = "black"
    pincel.lineWidth = 4;
    pincel.stroke();

    var angulo = Math.atan2(mouseY - ojoY, mouseX - ojoX);
    var pupilaX = ojoX + Math.cos(angulo) * 22;
    var pupilaY = ojoY + Math.sin(angulo) * 22;

    pincel.fillStyle = "rgb(255, 119, 0)";
    pincel.beginPath();
    pincel.arc(pupilaX, pupilaY, 18, 0, Math.PI * 2);
    pincel.fill();
}

lienzo.onmousemove = function(eventos){
    var rect = lienzo.getBoundingClientRect();
    var mouseX = eventos.clientX - rect.left;
    var mouseY = eventos.clientY - rect.top;

    dibujar(mouseX, mouseY);
};

dibujar(140, 80);