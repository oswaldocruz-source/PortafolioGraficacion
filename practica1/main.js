//concetar en canvas de html
var lienzo = document.getElementById("miLienzo");

//dibujar en 2d
var pincel = lienzo.getContext("2d");

// color del relleno
pincel.fillStyle = "red";

//parametros (X,Y, ANCHO, ALTO)
pincel.fillRect(50,50,100,100);

//contorno
pincel.strokeStyle = "black"
pincel.lineWidth = 4;
pincel.strokeRect(50,50,100,100)

//Triangulo
pincel.fillStyle = "blue";

//parametros
pincel.moveTo(230,180);
pincel.lineTo(280,280);
pincel.lineTo(190,280);
pincel.closePath();

pincel.fill();

//color de relleno
pincel.strokeStyle = "black";

//contorno
pincel.lineWidth = 4;
pincel.stroke();
