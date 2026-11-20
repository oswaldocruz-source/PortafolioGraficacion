<?php 
$host = "localhost";
$dbname = "practica4_db";
$user = "root";
$password = "";

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $user, 
        $password, 
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // EJECUTAR LA CONSULTA DE IMAGENES 
    $stmt = $pdo->query("SELECT id, imagen_base64 FROM imagenes ORDER BY id DESC");

    // Arreglo de resultados 
    $registros = $stmt->fetchAll(PDO::FETCH_ASSOC);

} catch (PDOException $e) {
    die("Error al conectar con MySQL: " . $e->getMessage());
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Imágenes en BD</title>
</head>
<body>
    <h2>Imágenes recuperadas de la BD con MySQL</h2>
    <p>Total de imágenes almacenadas: <?= count($registros) ?></p> 

    <div class="contenedor">
        <?php foreach($registros as $row): ?>
            <div class="tarjeta-img">
                <p><strong>ID #<?= $row['id'] ?></strong></p>

                <img 
                src="<?= htmlspecialchars($row['imagen_base64']) ?>" 
            </div>
        <?php endforeach; ?>
    </div>
    
</body>
</html>