
<?php
$journeyPlanets = [
    [
        'name' => 'Mercurius',
        'class' => 'mercurius',
        'type' => 'Rotsplaneet',
        'distance' => '57,9 miljoen km',
        'diameter' => '4.879 km',
        'day' => '58,6 aardse dagen',
        'year' => '88 aardse dagen',
        'description' => 'Klein, rotsachtig en razendsnel rond de zon. Mercurius heeft bijna geen atmosfeer om warmte vast te houden.',
        'fact' => 'Een jaar op Mercurius duurt korter dan drie maanden op aarde.',
        'orbit' => 46,
        'mobileOrbit' => 26,
        'angle' => 230
    ],
    [
        'name' => 'Venus',
        'class' => 'venus',
        'type' => 'Rotsplaneet',
        'distance' => '108,2 miljoen km',
        'diameter' => '12.104 km',
        'day' => '243 aardse dagen',
        'year' => '225 aardse dagen',
        'description' => 'Een wereld met dichte wolken en een extreem heet oppervlak. Venus draait bovendien de andere kant op dan de meeste planeten.',
        'fact' => 'Op Venus duurt een dag zelfs langer dan een jaar.',
        'orbit' => 78,
        'mobileOrbit' => 47,
        'angle' => 45
    ],
    [
        'name' => 'Aarde',
        'class' => 'aarde',
        'type' => 'Rotsplaneet',
        'distance' => '149,6 miljoen km',
        'diameter' => '12.742 km',
        'day' => '23 uur en 56 min',
        'year' => '365 dagen',
        'description' => 'Onze thuisbasis: een planeet met vloeibaar water aan het oppervlak en, voor zover we weten, de enige plek met leven.',
        'fact' => 'Ongeveer 71% van het aardoppervlak is bedekt met water.',
        'orbit' => 110,
        'mobileOrbit' => 68,
        'angle' => 110
    ],
    [
        'name' => 'Mars',
        'class' => 'mars',
        'type' => 'Rotsplaneet',
        'distance' => '227,9 miljoen km',
        'diameter' => '6.779 km',
        'day' => '24 uur en 37 min',
        'year' => '687 dagen',
        'description' => 'De rode planeet is koud en stoffig, met reusachtige vulkanen, diepe canyons en sporen van oud water.',
        'fact' => 'Olympus Mons op Mars is bijna drie keer zo hoog als de Mount Everest.',
        'orbit' => 142,
        'mobileOrbit' => 89,
        'angle' => 320
    ],
    [
        'name' => 'Jupiter',
        'class' => 'jupiter',
        'type' => 'Gasreus',
        'distance' => '778,5 miljoen km',
        'diameter' => '139.820 km',
        'day' => '9 uur en 56 min',
        'year' => '11,86 aardse jaren',
        'description' => 'Een enorme gasreus met kleurrijke wolkenbanden en stormen. Jupiter is zo groot dat alle andere planeten er samen in passen.',
        'fact' => 'De Grote Rode Vlek is een storm die al honderden jaren woedt.',
        'orbit' => 176,
        'mobileOrbit' => 110,
        'angle' => 15
    ],
    [
        'name' => 'Saturnus',
        'class' => 'saturnus',
        'type' => 'Gasreus',
        'distance' => '1,43 miljard km',
        'diameter' => '116.460 km',
        'day' => '10 uur en 33 min',
        'year' => '29,45 aardse jaren',
        'description' => 'Deze lichte gasreus is beroemd om zijn brede ringen, opgebouwd uit talloze stukken ijs en gesteente.',
        'fact' => 'Saturnus is zo licht dat hij in een reusachtige oceaan zou kunnen drijven.',
        'orbit' => 210,
        'mobileOrbit' => 131,
        'angle' => 165
    ],
    [
        'name' => 'Uranus',
        'class' => 'uranus',
        'type' => 'IJsreus',
        'distance' => '2,87 miljard km',
        'diameter' => '50.724 km',
        'day' => '17 uur en 14 min',
        'year' => '84 aardse jaren',
        'description' => 'Een verre, blauwgroene ijsreus met een atmosfeer van waterstof, helium en methaan.',
        'fact' => 'Uranus draait bijna op zijn zij en heeft daardoor extreme seizoenen.',
        'orbit' => 244,
        'mobileOrbit' => 152,
        'angle' => 265
    ],
    [
        'name' => 'Neptunus',
        'class' => 'neptunus',
        'type' => 'IJsreus',
        'distance' => '4,50 miljard km',
        'diameter' => '49.244 km',
        'day' => '16 uur en 6 min',
        'year' => '165 aardse jaren',
        'description' => 'Een donkere, ijskoude wereld aan de rand van het zonnestelsel, waar de atmosfeer wordt geteisterd door krachtige stormen.',
        'fact' => 'Neptunus werd eerst met berekeningen ontdekt en pas daarna door een telescoop waargenomen.',
        'orbit' => 278,
        'mobileOrbit' => 173,
        'angle' => 195
    ]
];
?>
<!DOCTYPE html>
<html lang="nl">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Explore Space</title>

    <link rel="stylesheet" href="style.css?v=<?= filemtime(__DIR__ . '/style.css') ?>">

</head>

<body>

    <!-- Achtergrond sterren -->
    <div class="stars"></div>

    <!-- Navigatie -->
    <nav class="navbar">

        <div class="logo">
            Explore<span>Space</span>
        </div>

        <button class="nav-toggle" type="button" aria-label="Open navigatiemenu" aria-expanded="false" aria-controls="primary-navigation">
            <span></span>
            <span></span>
            <span></span>
        </button>

        <div class="nav-links" id="primary-navigation">
            <a href="#home">Home</a>
            <a href="#journey">Zonnereis</a>
            <a href="#wormhole">Wormgat</a>
            <a href="#mission">Missie</a>
            <a href="#learning">GSAP leren</a>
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

            <a href="#journey" class="button">
                Start de ruimtereis
            </a>

        </div>


        <!-- Planeet -->

        <div class="planet-container">

            <div class="planet">

                <div class="planet-ring"></div>

            </div>

        </div>

    </section>

    <section class="journey-section" id="journey" aria-labelledby="journey-title">
        <div class="journey-inner">
            <div class="journey-heading">
                <p class="eyebrow">INTERACTIEVE RUIMTEMISSIE</p>
                <h2 id="journey-title">Kies je bestemming</h2>
                <p>Verken het zonnestelsel. Klik op een planeet om erheen te vliegen en ontdek wat je onderweg tegenkomt.</p>
            </div>

            <div class="mission-hud">
                <div class="mission-hud-copy">
                    <span class="hud-kicker">MISSIEVOORTGANG</span>
                    <strong><span id="discoveredCount">0</span><span class="hud-divider">/</span><?= count($journeyPlanets) ?> planeten ontdekt</strong>
                </div>
                <div class="mission-progress" role="progressbar" aria-label="Ontdekte planeten" aria-valuemin="0" aria-valuemax="<?= count($journeyPlanets) ?>" aria-valuenow="0">
                    <span id="missionProgress"></span>
                </div>
                <button class="mission-reset" id="resetMission" type="button">↺ Opnieuw</button>
            </div>

            <div class="solar-game">
                <div class="solar-map" id="solarMap" role="group" aria-label="Sterrenkaart: kies een planeet als bestemming">
                    <div class="map-starfield" aria-hidden="true"></div>
                    <?php foreach ($journeyPlanets as $planet): ?>
                        <span
                            class="orbit-ring"
                            aria-hidden="true"
                            style="--orbit-diameter: <?= (int) ($planet['orbit'] * 2) ?>px; --mobile-orbit-diameter: <?= (int) ($planet['mobileOrbit'] * 2) ?>px;"
                        ></span>
                    <?php endforeach; ?>

                    <div class="solar-sun" aria-label="De zon">
                        <span></span>
                    </div>
                    <div class="mission-ship" id="missionShip" aria-hidden="true">🚀</div>

                    <?php foreach ($journeyPlanets as $index => $planet): ?>
                        <button
                            class="destination-planet planet-<?= htmlspecialchars($planet['class'], ENT_QUOTES, 'UTF-8') ?>"
                            type="button"
                            data-index="<?= (int) $index ?>"
                            data-name="<?= htmlspecialchars($planet['name'], ENT_QUOTES, 'UTF-8') ?>"
                            data-type="<?= htmlspecialchars($planet['type'], ENT_QUOTES, 'UTF-8') ?>"
                            data-distance="<?= htmlspecialchars($planet['distance'], ENT_QUOTES, 'UTF-8') ?>"
                            data-diameter="<?= htmlspecialchars($planet['diameter'], ENT_QUOTES, 'UTF-8') ?>"
                            data-day="<?= htmlspecialchars($planet['day'], ENT_QUOTES, 'UTF-8') ?>"
                            data-year="<?= htmlspecialchars($planet['year'], ENT_QUOTES, 'UTF-8') ?>"
                            data-description="<?= htmlspecialchars($planet['description'], ENT_QUOTES, 'UTF-8') ?>"
                            data-fact="<?= htmlspecialchars($planet['fact'], ENT_QUOTES, 'UTF-8') ?>"
                            aria-label="Vlieg naar <?= htmlspecialchars($planet['name'], ENT_QUOTES, 'UTF-8') ?>"
                            aria-pressed="false"
                            style="--orbit-radius: <?= (int) $planet['orbit'] ?>px; --mobile-orbit-radius: <?= (int) $planet['mobileOrbit'] ?>px; --planet-angle: <?= (int) $planet['angle'] ?>deg; --reverse-angle: -<?= (int) $planet['angle'] ?>deg;"
                        >
                            <span class="planet-orb"><span class="planet-globe"></span></span>
                            <span class="destination-name"><?= htmlspecialchars($planet['name'], ENT_QUOTES, 'UTF-8') ?></span>
                            <span class="visited-mark" aria-hidden="true">✓</span>
                        </button>
                    <?php endforeach; ?>

                    <div class="map-coordinates" aria-hidden="true">SECTOR SOL-01 <span>•</span> MELKWEG</div>
                </div>

                <aside class="planet-dossier" aria-label="Planeetgegevens">
                    <div class="dossier-topline">
                        <span id="dossierStatus">MISSIECONSOLE</span>
                        <span id="dossierNumber">KIES EEN DOEL</span>
                    </div>

                    <div class="dossier-art" id="dossierArt" aria-hidden="true">
                        <div class="dossier-orbit"></div>
                        <div class="dossier-planet"><span></span></div>
                        <div class="dossier-scanline"></div>
                    </div>

                    <p class="dossier-type" id="planetType">KLAAR VOOR VERTREK</p>
                    <h3 id="planetName">Kies je bestemming</h3>
                    <p class="dossier-description" id="planetDescription">Selecteer een planeet op de sterrenkaart. Je raket vliegt erheen en de boordcomputer toont daarna alle details.</p>

                    <div class="planet-stats">
                        <div><span>AFSTAND TOT DE ZON</span><strong id="planetDistance">—</strong></div>
                        <div><span>DIAMETER</span><strong id="planetDiameter">—</strong></div>
                        <div><span>DAGLENGTE</span><strong id="planetDay">—</strong></div>
                        <div><span>OMLOOPTIJD</span><strong id="planetYear">—</strong></div>
                    </div>

                    <div class="planet-fact">
                        <span>✦ WIST JE DAT?</span>
                        <p id="planetFact">Je ontdekkingen worden bijgehouden in je missievoortgang.</p>
                    </div>

                    <div class="flight-controls">
                        <button type="button" id="previousPlanet" aria-label="Vorige planeet">←</button>
                        <span id="flightStatus" aria-live="polite">Kies een planeet om te beginnen</span>
                        <button type="button" id="nextPlanet" aria-label="Volgende planeet">→</button>
                    </div>
            </aside>
            </div>
        </div>
    </section>

    <section class="black-hole-section" id="wormhole" aria-labelledby="black-hole-title">
        <div class="black-hole-copy">
            <p class="eyebrow">EEN KLEINE OMWEG</p>
            <h2 id="black-hole-title">Durf jij het wormgat in?</h2>
            <p>Activeer het wormgat en zie hoe ruimteschepen, planeten en asteroïden door de zwaartekracht naar binnen spiralen.</p>
            <button class="button" id="warpButton" type="button">Activeer wormgat</button>
            <p class="warp-status" id="warpStatus" aria-live="polite">Wormgat stabiel</p>
        </div>

        <div class="black-hole-scene" aria-hidden="true">
            <div class="black-hole-halo"></div>
            <span class="warp-star warp-star-1"></span>
            <span class="warp-star warp-star-2"></span>
            <span class="warp-star warp-star-3"></span>
            <span class="warp-star warp-star-4"></span>
            <span class="warp-star warp-star-5"></span>
            <span class="warp-star warp-star-6"></span>
            <span class="warp-star warp-star-7"></span>
            <span class="warp-star warp-star-8"></span>
            <span class="warp-object warp-ship">🚀</span>
            <span class="warp-object warp-satellite">🛰️</span>
            <span class="warp-object warp-planet warp-earth"></span>
            <span class="warp-object warp-planet warp-mars"></span>
            <span class="warp-object warp-planet warp-ice"></span>
            <span class="warp-object warp-asteroid"></span>
            <div class="black-hole">
                <div class="black-hole-disc"></div>
                <div class="black-hole-core"></div>
            </div>
        </div>
    </section>

    <section class="launch-section" id="mission" aria-labelledby="mission-title">
        <div class="launch-copy">
            <p class="eyebrow">MISSIECONTROL</p>
            <h2 id="mission-title">Klaar voor lancering?</h2>
            <p>Start de aftelling en stuur je ruimteschip op missie.</p>
            <button class="button" id="launchButton" type="button">Start lancering</button>
            <p class="launch-status" id="launchStatus" aria-live="polite">Alle systemen gereed</p>
        </div>
        <div class="launch-scene" aria-hidden="true">
            <div class="launch-stars"></div>
            <span class="launch-rocket">🚀<span class="rocket-flame"></span></span>
            <span class="launch-horizon"></span>
        </div>
    </section>

    <section class="learning-section" id="learning" aria-labelledby="learning-title">
        <div class="section-title">
            <p>ANIMATIES IN DE KIJKER</p>
            <h2 id="learning-title">Wat doet GSAP hier?</h2>
        </div>

        <div class="lesson-grid">
            <article class="lesson-card">
                <div class="lesson-preview timeline-preview" aria-hidden="true">
                    <span class="demo-rocket">🚀</span>
                    <span class="demo-trail"></span>
                </div>
                <p class="lesson-technique">TIMELINE</p>
                <h3>Alles op het juiste moment</h3>
                <p>De lancering bestaat uit stappen die elkaar opvolgen: aftellen, opstijgen en vertrekken.</p>
                <button class="lesson-replay" type="button" data-demo="timeline">Speel opnieuw</button>
            </article>

            <article class="lesson-card">
                <div class="lesson-preview stagger-preview" aria-hidden="true">
                    <span></span><span></span><span></span><span></span><span></span>
                </div>
                <p class="lesson-technique">STAGGER</p>
                <h3>Niet alles tegelijk</h3>
                <p>In dit voorbeeld verschijnen sterren na elkaar. Met <code>stagger</code> doseer je de timing van een hele groep elementen.</p>
                <button class="lesson-replay" type="button" data-demo="stagger">Speel opnieuw</button>
            </article>

            <article class="lesson-card">
                <div class="lesson-preview scroll-preview" aria-hidden="true">
                    <span class="scroll-demo-planet"></span>
                    <span class="scroll-demo-line"></span>
                </div>
                <p class="lesson-technique">SCROLLTRIGGER</p>
                <h3>Scroll bepaalt de animatie</h3>
                <p>ScrollTrigger laat de spelkaart en missieconsole soepel binnenkomen wanneer je de reis bereikt.</p>
                <a class="lesson-replay" href="#journey">Start de missie</a>
            </article>
        </div>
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

    <script src="script.js?v=<?= filemtime(__DIR__ . '/script.js') ?>"></script>

</body>

</html>