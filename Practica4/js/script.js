var selectModelo = document.getElementById("modelo");
var c1 = document.getElementById("c1");
var c2 = document.getElementById("c2");
var c3 = document.getElementById("c3");
var txtColor = document.getElementById("txtColor");
var canvas = document.getElementById("cv");
var ctx = canvas.getContext("2d");

function cambiarColor() {
    var v1 = c1.value;
    var v2 = c2.value;
    var v3 = c3.value;
    var color = "";

    if (selectModelo.value === "RGB") {
        color = "rgb(" + v1 + "," + v2 + "," + v3 + ")";
    }

    if (selectModelo.value === "CMY") {
        color = "rgb(" + (255 - v1) + "," + (255 - v2) + "," + (255 - v3) + ")";
    }

    if (selectModelo.value === "HSL") {
        color = "hsl(" + v1 + "," + v2 + "%," + v3 + "%)";
    }

    txtColor.innerText = color;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.arc(50, 50, 40, 0, 2 * Math.PI); // centro (50,50), radio 40
    ctx.closePath();

    ctx.fillStyle = color;
    ctx.fill();
    ctx.stroke();
}

selectModelo.onchange = function () {
    c1.max = (selectModelo.value === "HSL") ? 360 : 255;
    c2.max = (selectModelo.value === "HSL") ? 100 : 255;
    c3.max = (selectModelo.value === "HSL") ? 100 : 255;

    cambiarColor();
};

c1.oninput = cambiarColor;
c2.oninput = cambiarColor;
c3.oninput = cambiarColor;

cambiarColor();

//funcion para exportar a imagen PNG y JPEG

function exportar(formato){
    var canvasTemporal = document.createElement("canvas");
    var ctxTemporal = canvasTemporal.getContext("2d");

    canvasTemporal.width = canvas.width;
    canvasTemporal.height = canvas.height;


    if(formato === "jpeg"){
        ctxTemporal.fillStyle = "#FFFFFF"; // Color de fondo blanco
        ctxTemporal.fillRect(0, 0, canvasTemporal.width, canvasTemporal.height);
    }
    ctxTemporal.drawImage(canvas, 0, 0);
    var enlace = document.createElement("a");
    enlace.download = "star." + (formato === "png" ? "png" : "jpeg");
    enlace.href = canvasTemporal.toDataURL("image/" + formato, 0.9);
    enlace.click();
}

function convertirBase64(){
    var cadenaBase64 = canvas.toDataURL("image/png");
    console.log("cadena en Base 64 de la imageen");
    console.log(cadenaBase64);

    alert("imagen convertida a Base 64");
}

function guardarEnBD() {
    //convertir canvas a base 64
    var cadenaBase64 = canvas.toDataURL("image/png");
    var datos = { image: cadenaBase64}

    //funcion fetch para enviar la cadena al servidor 

    fetch("guardar.php", {
        method: "POST", 
        headers: {
            "Content-Type": "application/jonson"
        },
        body: JSON.stringify(datos)
    })

    .then(function(respuesta) {
        return respuesta.json();
    })
    
    .then(function(resultado) {

        if (resultado.exito) {
            alert("Imagen resistrada");
        }else{
            alert("Fallo en el regidtro de la imagen");
        } 
    })

    .catch(function(error) {
        console.error("Error en la peticion:", error);
        alert("Ocurrio un error en la conexion con el servidor.");
    });
    
}