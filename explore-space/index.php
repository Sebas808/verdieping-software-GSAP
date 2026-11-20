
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
                <p class="eyebrow">SCROLL-TRIGGERED REIS</p>
                <h2 id="journey-title">Reis door ons zonnestelsel</h2>
                <p>Scroll om langs Mars, Jupiter en Saturnus te reizen.</p>
            </div>

            <div class="journey-window">
                <div class="journey-track">
                    <article class="journey-stop" data-journey-name="Mars" data-journey-copy="De rode planeet: onze eerste halte op deze reis.">
                        <div class="journey-planet journey-mars" aria-hidden="true"></div>
                        <p>HALTE 01</p>
                        <h3>Mars</h3>
                    </article>
                    <article class="journey-stop" data-journey-name="Jupiter" data-journey-copy="De grootste planeet van ons zonnestelsel komt in zicht.">
                        <div class="journey-planet journey-jupiter" aria-hidden="true"></div>
                        <p>HALTE 02</p>
                        <h3>Jupiter</h3>
                    </article>
                    <article class="journey-stop" data-journey-name="Saturnus" data-journey-copy="We eindigen bij Saturnus en zijn indrukwekkende ringen.">
                        <div class="journey-planet journey-saturn" aria-hidden="true"></div>
                        <p>HALTE 03</p>
                        <h3>Saturnus</h3>
                    </article>
                </div>
                <span class="journey-ship" aria-hidden="true">🚀</span>
            </div>

            <div class="journey-readout" aria-live="polite">
                <span>HUIDIGE BESTEMMING</span>
                <strong id="journey-destination">Mars</strong>
                <p id="journey-description">De rode planeet: onze eerste halte op deze reis.</p>
            </div>

            <p class="journey-hint">Scroll verder om de reis te vervolgen ↓</p>
        </div>
    </section>

    <section class="black-hole-section" id="wormhole" aria-labelledby="black-hole-title">
        <div class="black-hole-copy">
            <p class="eyebrow">EEN KLEINE OMWEG</p>
            <h2 id="black-hole-title">Durf jij het wormgat in?</h2>
            <p>Activeer het wormgat en zie hoe de ruimte om je heen wordt meegezogen.</p>
            <button class="button" id="warpButton" type="button">Activeer wormgat</button>
            <p class="warp-status" id="warpStatus" aria-live="polite">Wormgat stabiel</p>
        </div>

        <div class="black-hole-scene" aria-hidden="true">
            <span class="warp-star warp-star-1"></span>
            <span class="warp-star warp-star-2"></span>
            <span class="warp-star warp-star-3"></span>
            <span class="warp-star warp-star-4"></span>
            <span class="warp-star warp-star-5"></span>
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
                <p>Tijdens de zonnereis loopt de animatie mee met jouw scrollpositie, dankzij <code>scrub</code>.</p>
                <a class="lesson-replay" href="#journey">Bekijk de zonnereis</a>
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