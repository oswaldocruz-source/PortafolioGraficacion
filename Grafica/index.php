<?php
$conexion = new mysqli("localhost", "root", "", "practica4_db");
$resultado = $conexion->query("SELECT producto, stock FROM productos");
$datos = [];
while ($row = $resultado->fetch_assoc()) {
    $datos[] = $row;

}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Practica de graficas</title>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

</head>
<body>
    <h2>Grafica de Productos con BD</h2>
    <div style="width: 400px; margin: auto;">
        <canvas id="graficaBarras"></canvas>
    </div>

    <script>
        const datosPhp = <?php echo json_encode($datos); ?>;
        const etiquetas = datosPhp.map(item => item.producto);
        const valores = datosPhp.map(item => item.stock);

        const ctx = document.getElementById('graficaBarras').getContext('2d');

        //Creamos la grafica usando la libreria Chart.js
        new Chart(ctx, {
            type: 'line', //line - bar - pie -doughnut - radar - polarArea
            data: {
                labels: etiquetas,
                datasets: [{
                    label: 'Cantidad en Stock',
                    data: valores,
                    backgroundColor: 'rgba(150, 19, 211, 0.95)',
                    borderColor: 'rgb(11, 14, 10)',
                    borderWidth: 1 
                }]

            },
            options: {
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });

    </script>
</body>
</html>