
<?php

require_once "config.php";

$stmt = $pdo->query("SELECT * FROM planets ORDER BY id");
$planets = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo "Aantal planeten: " . count($planets);
?>
<!DOCTYPE html>
<html lang="nl">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Explore Space</title>

    <link rel="stylesheet" href="style.css">

</head>

<body>

    <!-- Achtergrond sterren -->
    <div class="stars"></div>

    <!-- Navigatie -->
    <nav class="navbar">

        <div class="logo">
            Explore<span>Space</span>
        </div>

        <div class="nav-links">
            <a href="#home">Home</a>
            <a href="#planets">Planeten</a>
        </div>

    </nav>


    <!-- HERO -->

    <section class="hero" id="home">

        <div class="hero-content">

            <p class="small-title">WELCOME TO THE UNIVERSE</p>

            <h1>
                Explore<br>
                <span>Space</span>
            </h1>

            <p class="hero-text">
                Ontdek de planeten van ons zonnestelsel
                en leer meer over de ruimte.
            </p>

            <a href="#planets" class="button">
                Ontdek planeten
            </a>

        </div>


        <!-- Planeet -->

        <div class="planet-container">

            <div class="planet">

                <div class="planet-ring"></div>

            </div>

        </div>

    </section>
<section class="space-lab" id="space-lab">

    <div class="lab-header">
        <p>INTERACTIVE SPACE LAB</p>
        <h2>Explore the Universe</h2>
        <span>Beweeg je muis en klik op de planeet</span>
    </div>

    <div class="space-box">

        <div class="orbit orbit-1"></div>
        <div class="orbit orbit-2"></div>
        <div class="orbit orbit-3"></div>

        <div class="lab-star star-1"></div>
        <div class="lab-star star-2"></div>
        <div class="lab-star star-3"></div>
        <div class="lab-star star-4"></div>
        <div class="lab-star star-5"></div>
        <div class="lab-star star-6"></div>

       <div class="interactive-planet">

    <div class="planet-glow"></div>

    <div class="planet-surface earth">
        
        <div class="planet-details"></div>

    </div>

    <div class="planet-ring-lab"></div>

</div>

        <div class="planet-label">
            <span>PLANET</span>
            <strong>EXPLORE-01</strong>
        </div>

        <div class="lab-controls">

            <button id="rotatePlanet">
                ↻ Rotate
            </button>

            <button id="pulsePlanet">
                ✦ Pulse
            </button>

            <button id="resetPlanet">
                ↺ Reset
            </button>

        </div>

    </div>

</section>

    <!-- PLANETEN -->
<h1 style="color: red;">TEST</h1>
    <section class="planets-section" id="planets">

        <div class="section-title">

            <p>OUR SOLAR SYSTEM</p>

            <h2>Ontdek de planeten</h2>

        </div>


        <div class="planet-grid">

            <?php foreach ($planets as $planet): ?>

                <div class="planet-card">

                    <div
                        class="planet-circle"
                        style="background: <?= htmlspecialchars($planet['color']) ?>;"
                    ></div>

                    <div class="planet-info">

                        <p class="planet-type">
                            <?= htmlspecialchars($planet['type']) ?>
                        </p>

                        <h3>
                            <?= htmlspecialchars($planet['name']) ?>
                        </h3>

                        <p>
                            <?= htmlspecialchars($planet['description']) ?>
                        </p>
<div class="planet-actions">

    <button
        class="select-planet"
        data-planet-name="<?= htmlspecialchars($planet['name']) ?>"
        data-planet-color="<?= htmlspecialchars($planet['color']) ?>"
    >
        🚀 Explore
    </button>

    <a
        href="planet.php?id=<?= $planet['id'] ?>"
        class="card-button"
    >
        Meer info →
    </a>

</div>

                    </div>

                </div>

            <?php endforeach; ?>

        </div>
<div style="display:none"></div>
    </section>


    <!-- FOOTER -->

    <footer>

        <h2>ExploreSpace</h2>

        <p>
            Een klein project gemaakt met PHP, MySQL en GSAP.
        </p>

        <p class="copyright">
            © 2026 ExploreSpace
        </p>

    </footer>


    <!-- GSAP -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>

    <script src="script.js"></script>

</body>

</html>