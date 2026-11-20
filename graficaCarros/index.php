<?php
$conexion = new mysqli("localhost", "root", "", "practica4_db");

// 1. Cambiamos la consulta para apuntar a la tabla 'carros'
$resultado = $conexion->query("SELECT carro, stock FROM carros");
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
    <title>Gráfica de Carros con BD</title>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>
    <h2 style="text-align: center;">Gráfica de Stock de Carros</h2>
    <div style="width: 700px; margin: auto;">
        <canvas id="graficaCarros"></canvas>
    </div>

    <script>
        const datosPhp = <?php echo json_encode($datos); ?>;
        const etiquetas = datosPhp.map(item => item.carro);
        const valores = datosPhp.map(item => item.stock);

        const ctx = document.getElementById('graficaCarros').getContext('2d');

        // Creamos la gráfica usando Chart.js
        new Chart(ctx, {
            type: 'bar', // 
            data: {
                labels: etiquetas,
                datasets: [{
                    label: 'Unidades en Stock',
                    data: valores,
                    backgroundColor: 'rgba(54, 162, 235, 0.8)',
                    borderColor: 'rgb(41, 128, 185)',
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