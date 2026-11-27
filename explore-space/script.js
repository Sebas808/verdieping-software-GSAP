gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion) {
    const heroTimeline = gsap.timeline();

    heroTimeline
        .from(".navbar", {
            y: -100,
            opacity: 0,
            duration: 1
        })
        .from(".small-title", {
            y: 30,
            opacity: 0,
            duration: 0.6
        })
        .from(".hero h1", {
            y: 80,
            opacity: 0,
            duration: 1
        })
        .from(".hero-text", {
            y: 30,
            opacity: 0,
            duration: 0.6
        })
        .from(".hero .button", {
            y: 30,
            opacity: 0,
            duration: 0.6
        });

    gsap.from(".planet", {
        scale: 0.2,
        opacity: 0,
        rotation: -180,
        duration: 2,
        ease: "power3.out"
    });

    gsap.to(".planet", {
        rotation: 360,
        duration: 30,
        repeat: -1,
        ease: "none"
    });

    gsap.to(".stars", {
        backgroundPosition: "200px 200px",
        duration: 20,
        repeat: -1,
        ease: "none"
    });

    gsap.from(".section-title", {
        scrollTrigger: {
            trigger: ".section-title",
            start: "top 85%"
        },
        y: 50,
        opacity: 0,
        duration: 1
    });

    gsap.from(".mission-hud", {
        scrollTrigger: {
            trigger: ".journey-section",
            start: "top 70%"
        },
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
    });

    gsap.from(".solar-game", {
        scrollTrigger: {
            trigger: ".solar-game",
            start: "top 82%"
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    gsap.from(".destination-planet", {
        scrollTrigger: {
            trigger: ".solar-map",
            start: "top 82%"
        },
        scale: 0,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "back.out(1.7)"
    });

    gsap.to(".solar-sun span", {
        scale: 1.14,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    document.addEventListener("mousemove", (event) => {
        const x = (event.clientX / window.innerWidth - 0.5) * 20;
        const y = (event.clientY / window.innerHeight - 0.5) * 20;

        gsap.to(".planet", {
            x,
            y,
            duration: 1,
            ease: "power2.out"
        });
    });

}

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
    const closeNavigation = () => {
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigatiemenu");
        navLinks.classList.remove("is-open");
    };

    navToggle.addEventListener("click", () => {
        const isOpen = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", String(!isOpen));
        navToggle.setAttribute(
            "aria-label",
            isOpen ? "Open navigatiemenu" : "Sluit navigatiemenu"
        );
        navLinks.classList.toggle("is-open", !isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeNavigation);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeNavigation();
        }
    });
}

const solarMap = document.getElementById("solarMap");
const missionShip = document.getElementById("missionShip");
const destinationButtons = Array.from(document.querySelectorAll(".destination-planet"));
const flightStatus = document.getElementById("flightStatus");
const dossierStatus = document.getElementById("dossierStatus");
const dossierNumber = document.getElementById("dossierNumber");
const dossierArt = document.getElementById("dossierArt");
const dossierScanline = document.querySelector(".dossier-scanline");
const discoveredCount = document.getElementById("discoveredCount");
const missionProgress = document.getElementById("missionProgress");
const progressBar = document.querySelector(".mission-progress");
const visitedPlanets = new Set();
let currentPlanetIndex = null;
let targetPlanetIndex = null;
let flightTimeline = null;

if (
    solarMap &&
    missionShip &&
    flightStatus &&
    dossierStatus &&
    dossierNumber &&
    dossierArt &&
    discoveredCount &&
    missionProgress &&
    progressBar &&
    destinationButtons.length > 0
) {
    const dossierFields = {
        type: document.getElementById("planetType"),
        name: document.getElementById("planetName"),
        description: document.getElementById("planetDescription"),
        distance: document.getElementById("planetDistance"),
        diameter: document.getElementById("planetDiameter"),
        day: document.getElementById("planetDay"),
        year: document.getElementById("planetYear"),
        fact: document.getElementById("planetFact")
    };

    const updateProgress = () => {
        const found = visitedPlanets.size;
        const percentage = (found / destinationButtons.length) * 100;

        discoveredCount.textContent = String(found);
        missionProgress.style.width = `${percentage}%`;
        progressBar.setAttribute("aria-valuenow", String(found));

        if (!prefersReducedMotion) {
            gsap.fromTo(
                discoveredCount,
                { scale: 1.35, color: "#c4b5fd" },
                { scale: 1, color: "#ffffff", duration: 0.45, ease: "back.out(2)" }
            );
        }
    };

    const updateDossier = (planet, index, status) => {
        dossierFields.type.textContent = planet.dataset.type.toUpperCase();
        dossierFields.name.textContent = planet.dataset.name;
        dossierFields.description.textContent = planet.dataset.description;
        dossierFields.distance.textContent = planet.dataset.distance;
        dossierFields.diameter.textContent = planet.dataset.diameter;
        dossierFields.day.textContent = planet.dataset.day;
        dossierFields.year.textContent = planet.dataset.year;
        dossierFields.fact.textContent = planet.dataset.fact;
        dossierStatus.textContent = status;
        dossierNumber.textContent = `BESTEMMING ${String(index + 1).padStart(2, "0")}`;
        dossierArt.dataset.planet = planet.className
            .split(" ")
            .find((className) => className.startsWith("planet-"))
            .replace("planet-", "");
    };

    const getShipPosition = () => ({
        x: Number(gsap.getProperty(missionShip, "x")) || 0,
        y: Number(gsap.getProperty(missionShip, "y")) || 0
    });

    const travelToPlanet = (index) => {
        const destination = destinationButtons[index];

        if (!destination) {
            return;
        }

        if (flightTimeline) {
            flightTimeline.kill();
            flightTimeline = null;
        }

        if (currentPlanetIndex === index && targetPlanetIndex === null) {
            updateDossier(destination, index, "AANGEKOMEN");
            flightStatus.textContent = `Je bent aangekomen bij ${destination.dataset.name}`;
            return;
        }

        targetPlanetIndex = index;
        destinationButtons.forEach((planet, planetIndex) => {
            planet.classList.toggle("is-target", planetIndex === index);
            planet.setAttribute("aria-pressed", String(planetIndex === index));
        });

        updateDossier(destination, index, "ONDERWEG");
        flightStatus.textContent = `Vlucht naar ${destination.dataset.name}`;

        if (dossierScanline && !prefersReducedMotion) {
            gsap.fromTo(
                dossierScanline,
                { y: 0, opacity: 0.8 },
                { y: 174, opacity: 0, duration: 0.65, ease: "power1.inOut" }
            );
        }

        const mapBounds = solarMap.getBoundingClientRect();
        const destinationBounds = destination.getBoundingClientRect();
        const targetX =
            destinationBounds.left + destinationBounds.width / 2 -
            (mapBounds.left + mapBounds.width / 2);
        const targetY =
            destinationBounds.top + destinationBounds.height / 2 -
            (mapBounds.top + mapBounds.height / 2);
        const currentPosition = getShipPosition();
        const angle =
            Math.atan2(targetY - currentPosition.y, targetX - currentPosition.x) *
            180 / Math.PI + 90;

        missionShip.classList.add("is-visible");

        const arrive = () => {
            currentPlanetIndex = index;
            targetPlanetIndex = null;
            destination.classList.add("is-visited", "is-current");
            visitedPlanets.add(index);
            destinationButtons.forEach((planet, planetIndex) => {
                if (planetIndex !== index) {
                    planet.classList.remove("is-current");
                }
            });
            dossierStatus.textContent = "GEARRIVEERD";
            flightStatus.textContent = `Je bent aangekomen bij ${destination.dataset.name}`;
            updateProgress();
            flightTimeline = null;
        };

        if (prefersReducedMotion) {
            gsap.set(missionShip, {
                x: targetX,
                y: targetY,
                rotation: angle,
                scale: 1,
                opacity: 1
            });
            arrive();
            return;
        }

        flightTimeline = gsap.timeline({ onComplete: arrive });
        flightTimeline
            .to(missionShip, {
                scale: 1.45,
                duration: 0.18,
                ease: "power2.out"
            })
            .to(missionShip, {
                x: targetX,
                y: targetY,
                rotation: angle,
                duration: 1.25,
                ease: "power2.inOut"
            })
            .to(missionShip, {
                scale: 1,
                duration: 0.22,
                ease: "back.out(2)"
            });

        gsap.fromTo(
            destination.querySelector(".planet-orb"),
            { scale: 0.65 },
            { scale: 1.25, duration: 0.45, yoyo: true, repeat: 1, ease: "power2.out" }
        );
    };

    destinationButtons.forEach((planet) => {
        planet.addEventListener("click", () => {
            travelToPlanet(Number(planet.dataset.index));
        });
    });

    document.getElementById("previousPlanet").addEventListener("click", () => {
        const nextIndex = currentPlanetIndex === null
            ? destinationButtons.length - 1
            : (currentPlanetIndex - 1 + destinationButtons.length) % destinationButtons.length;

        travelToPlanet(nextIndex);
    });

    document.getElementById("nextPlanet").addEventListener("click", () => {
        const nextIndex = currentPlanetIndex === null
            ? 0
            : (currentPlanetIndex + 1) % destinationButtons.length;

        travelToPlanet(nextIndex);
    });

    document.getElementById("resetMission").addEventListener("click", () => {
        if (flightTimeline) {
            flightTimeline.kill();
            flightTimeline = null;
        }

        currentPlanetIndex = null;
        targetPlanetIndex = null;
        visitedPlanets.clear();
        destinationButtons.forEach((planet) => {
            planet.classList.remove("is-target", "is-current", "is-visited");
            planet.setAttribute("aria-pressed", "false");
        });

        gsap.to(missionShip, {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 0.5,
            opacity: 0,
            duration: prefersReducedMotion ? 0 : 0.45,
            ease: "power2.in"
        });
        missionShip.classList.remove("is-visible");

        dossierStatus.textContent = "MISSIECONSOLE";
        dossierNumber.textContent = "KIES EEN DOEL";
        dossierArt.removeAttribute("data-planet");
        dossierFields.type.textContent = "KLAAR VOOR VERTREK";
        dossierFields.name.textContent = "Kies je bestemming";
        dossierFields.description.textContent =
            "Selecteer een planeet op de sterrenkaart. Je raket vliegt erheen en de boordcomputer toont daarna alle details.";
        dossierFields.distance.textContent = "—";
        dossierFields.diameter.textContent = "—";
        dossierFields.day.textContent = "—";
        dossierFields.year.textContent = "—";
        dossierFields.fact.textContent =
            "Je ontdekkingen worden bijgehouden in je missievoortgang.";
        flightStatus.textContent = "Kies een planeet om te beginnen";
        updateProgress();
    });
}

const warpButton = document.getElementById("warpButton");
const warpStatus = document.getElementById("warpStatus");
const blackHoleSection = document.querySelector(".black-hole-section");
const blackHoleScene = document.querySelector(".black-hole-scene");
const blackHole = document.querySelector(".black-hole");
const blackHoleCore = document.querySelector(".black-hole-core");
const blackHoleDisc = document.querySelector(".black-hole-disc");
const blackHoleHalo = document.querySelector(".black-hole-halo");
const warpObjects = gsap.utils.toArray(".warp-object");
const warpStars = gsap.utils.toArray(".warp-star");
const blackHoleIdle = blackHoleHalo && !prefersReducedMotion
    ? gsap.to(blackHoleHalo, {
        scale: 1.12,
        opacity: 0.82,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    })
    : null;

if (
    warpButton &&
    warpStatus &&
    blackHoleSection &&
    blackHoleScene &&
    blackHole &&
    blackHoleCore &&
    blackHoleDisc &&
    blackHoleHalo
) {
    warpButton.addEventListener("click", () => {
        warpButton.disabled = true;
        warpButton.textContent = "Wormgat actief...";
        warpStatus.textContent = "Ruimteschepen, planeten en asteroïden worden meegezogen...";

        if (prefersReducedMotion) {
            warpStatus.textContent = "Wormgat geactiveerd (animatie overgeslagen).";
            warpButton.disabled = false;
            warpButton.textContent = "Activeer wormgat";
            return;
        }

        if (blackHoleIdle) {
            blackHoleIdle.pause();
        }

        gsap.set([...warpObjects, ...warpStars], { clearProps: "transform,opacity" });
        blackHoleSection.classList.add("is-warping");

        const holeBounds = blackHole.getBoundingClientRect();
        const centerX = holeBounds.left + holeBounds.width / 2;
        const centerY = holeBounds.top + holeBounds.height / 2;

        const timeline = gsap.timeline({
            onComplete: () => {
                gsap.set([...warpObjects, ...warpStars], { clearProps: "transform,opacity" });
                gsap.set(blackHoleDisc, { rotation: -18, scale: 1 });
                gsap.set(blackHoleCore, { clearProps: "transform" });
                gsap.set(blackHoleHalo, { clearProps: "transform,opacity" });
                blackHoleSection.classList.remove("is-warping");
                if (blackHoleIdle) {
                    blackHoleIdle.restart();
                }
                warpStatus.textContent = "De ruimteschepen en planeten zijn door het wormgat gegaan!";
                warpButton.disabled = false;
                warpButton.textContent = "Activeer wormgat";
            }
        });

        timeline
            .to(blackHoleDisc, {
                rotation: 702,
                scale: 1.22,
                duration: 2.45,
                ease: "power2.inOut"
            })
            .to(
                blackHoleCore,
                {
                    scale: 1.28,
                    duration: 0.45,
                    yoyo: true,
                    repeat: 3,
                    ease: "power2.inOut"
                },
                0
            )
            .to(
                blackHoleHalo,
                {
                    scale: 1.55,
                    opacity: 1,
                    duration: 0.55,
                    yoyo: true,
                    repeat: 1,
                    ease: "power2.inOut"
                },
                0
            );

        warpStars.forEach((star, index) => {
            const bounds = star.getBoundingClientRect();
            const starX = bounds.left + bounds.width / 2;
            const starY = bounds.top + bounds.height / 2;

            timeline.to(
                star,
                {
                    x: centerX - starX,
                    y: centerY - starY,
                    scale: 0,
                    opacity: 0,
                    duration: 1.15,
                    ease: "power2.in"
                },
                0.25 + index * 0.035
            );
        });

        warpObjects.forEach((object, index) => {
            const bounds = object.getBoundingClientRect();
            const startX = bounds.left + bounds.width / 2 - centerX;
            const startY = bounds.top + bounds.height / 2 - centerY;
            const startRadius = Math.hypot(startX, startY);
            const startAngle = Math.atan2(startY, startX);
            const spinDirection = index % 2 === 0 ? 1 : -1;
            const firstAngle = startAngle + spinDirection * Math.PI * 0.92;
            const secondAngle = firstAngle + spinDirection * Math.PI * 0.92;
            const firstRadius = startRadius * 0.66;
            const secondRadius = startRadius * 0.3;
            const firstPoint = {
                x: Math.cos(firstAngle) * firstRadius - startX,
                y: Math.sin(firstAngle) * firstRadius - startY
            };
            const secondPoint = {
                x: Math.cos(secondAngle) * secondRadius - startX,
                y: Math.sin(secondAngle) * secondRadius - startY
            };
            const finalPoint = { x: -startX, y: -startY };
            const flight = gsap.timeline();

            flight
                .to(object, {
                    ...firstPoint,
                    rotation: spinDirection * 260,
                    duration: 0.58,
                    ease: "power2.in"
                })
                .to(object, {
                    ...secondPoint,
                    rotation: spinDirection * 520,
                    scale: 0.68,
                    duration: 0.52,
                    ease: "power2.in"
                })
                .to(object, {
                    ...finalPoint,
                    rotation: spinDirection * 800,
                    scale: 0.02,
                    opacity: 0,
                    duration: 0.38,
                    ease: "power3.in"
                });

            timeline.add(flight, 0.3 + index * 0.12);
        });
    });
}

const launchButton = document.getElementById("launchButton");
const launchStatus = document.getElementById("launchStatus");
const launchRocket = document.querySelector(".launch-rocket");
const launchScene = document.querySelector(".launch-scene");
const rocketFlame = document.querySelector(".rocket-flame");

if (launchButton && launchStatus && launchRocket && launchScene && rocketFlame) {
    launchButton.addEventListener("click", () => {
        if (launchButton.disabled) {
            return;
        }

        if (prefersReducedMotion) {
            launchStatus.textContent = "Missie gestart!";
            return;
        }

        launchButton.disabled = true;
        launchStatus.textContent = "Alle systemen controleren...";
        gsap.set(launchRocket, { y: 0 });
        gsap.set(rocketFlame, { opacity: 0, scale: 0.7 });

        const timeline = gsap.timeline({
            onComplete: () => {
                launchStatus.textContent = "Missie gestart!";
                launchButton.disabled = false;
                gsap.set(launchRocket, { y: 0 });
                gsap.set(rocketFlame, { opacity: 0, scale: 0.7 });
            }
        });

        timeline
            .call(() => { launchStatus.textContent = "T-minus 3"; }, null, 0.3)
            .call(() => { launchStatus.textContent = "T-minus 2"; }, null, 0.9)
            .call(() => { launchStatus.textContent = "T-minus 1"; }, null, 1.5)
            .to(rocketFlame, {
                opacity: 1,
                scale: 1.3,
                duration: 0.3
            }, 1.5)
            .to(launchRocket, {
                y: () => -(launchScene.clientHeight + 120),
                duration: 2,
                ease: "power2.in"
            }, 1.8);
    });
}

document.querySelectorAll(".lesson-replay[data-demo]").forEach((button) => {
    button.addEventListener("click", () => {
        const card = button.closest(".lesson-card");
        const preview = card.querySelector(".lesson-preview");

        if (button.dataset.demo === "timeline") {
            const rocket = preview.querySelector(".demo-rocket");
            gsap.killTweensOf(rocket);
            gsap.set(rocket, { x: 0, rotation: 0 });

            if (prefersReducedMotion) {
                gsap.set(rocket, { x: preview.clientWidth * 0.55 });
                return;
            }

            gsap.timeline()
                .to(rocket, {
                    x: preview.clientWidth * 0.3,
                    duration: 0.5,
                    ease: "power1.in"
                })
                .to(rocket, {
                    x: preview.clientWidth * 0.55,
                    rotation: 35,
                    duration: 0.6,
                    ease: "power2.in"
                });
        }

        if (button.dataset.demo === "stagger") {
            const dots = preview.querySelectorAll("span");
            gsap.killTweensOf(dots);

            if (prefersReducedMotion) {
                gsap.set(dots, { scale: 1, opacity: 1 });
                return;
            }

            gsap.fromTo(
                dots,
                { scale: 0.3, opacity: 0.3 },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 0.45,
                    stagger: 0.12,
                    ease: "back.out(2)"
                }
            );
        }
    });
});
