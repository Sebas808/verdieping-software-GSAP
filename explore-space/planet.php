<?php

require_once "config.php";

if (!isset($_GET['id'])) {
    header("Location: index.php");
    exit;
}

$id = intval($_GET['id']);

$stmt = $pdo->prepare("SELECT * FROM planets WHERE id = ?");
$stmt->execute([$id]);

$planet = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$planet) {
    die("Planeet niet gevonden.");
}

?>

<!DOCTYPE html>
<html lang="nl">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title><?= htmlspecialchars($planet['name']) ?> - Explore Space</title>

    <link rel="stylesheet" href="style.css?v=<?= filemtime(__DIR__ . '/style.css') ?>">

</head>

<body>

    <div class="stars"></div>

    <nav class="navbar">

        <div class="logo">
            Explore<span>Space</span>
        </div>

        <div class="nav-links">

            <a href="index.php">
                ← Terug
            </a>

        </div>

    </nav>


    <main class="planet-detail">

        <div
            class="detail-planet"
            style="background: <?= htmlspecialchars($planet['color']) ?>;"
        ></div>


        <div class="detail-content">

            <p class="planet-type">
                <?= htmlspecialchars($planet['type']) ?>
            </p>

            <h1>
                <?= htmlspecialchars($planet['name']) ?>
            </h1>

            <p class="detail-description">
                <?= htmlspecialchars($planet['description']) ?>
            </p>

            <div class="distance-box">

                <span>Afstand tot de zon</span>

                <strong>
                    <?= htmlspecialchars($planet['distance']) ?>
                </strong>

            </div>

            <a href="index.php#journey" class="button">
                Terug naar zonnereis
            </a>

        </div>

    </main>


    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>

    <script src="script.js?v=<?= filemtime(__DIR__ . '/script.js') ?>"></script>

</body>

</html>