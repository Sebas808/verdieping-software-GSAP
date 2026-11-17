gsap.registerPlugin(ScrollTrigger);


// =========================
// HERO
// =========================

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


// =========================
// GROTE PLANEET
// =========================

gsap.from(".planet", {
    scale: 0.2,
    opacity: 0,
    rotation: -180,
    duration: 2,
    ease: "power3.out"
});


// Planeet langzaam laten draaien

gsap.to(".planet", {
    rotation: 360,
    duration: 30,
    repeat: -1,
    ease: "none"
});


// =========================
// STERREN
// =========================

gsap.to(".stars", {
    backgroundPosition: "200px 200px",
    duration: 20,
    repeat: -1,
    ease: "none"
});


// =========================
// PLANETEN
// =========================

// Eerst zichtbaar maken

gsap.set(".planet-card", {
    opacity: 1,
    y: 0
});


// Kaarten komen omhoog bij scrollen

gsap.from(".planet-card", {
    scrollTrigger: {
        trigger: ".planet-grid",
        start: "top 80%"
    },
    y: 80,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power2.out"
});


// =========================
// TITEL
// =========================

gsap.from(".section-title", {
    scrollTrigger: {
        trigger: ".section-title",
        start: "top 85%"
    },

    y: 50,
    opacity: 0,

    duration: 1
});


// =========================
// MOUSE EFFECT
// =========================

document.addEventListener("mousemove", (event) => {

    const x = (event.clientX / window.innerWidth - 0.5) * 20;
    const y = (event.clientY / window.innerHeight - 0.5) * 20;

    gsap.to(".planet", {
        x: x,
        y: y,
        duration: 1,
        ease: "power2.out"
    });

});


// =========================
// HOVER OP PLANETEN
// =========================

document.querySelectorAll(".planet-card").forEach((card) => {

    card.addEventListener("mouseenter", () => {

        gsap.to(card, {
            y: -15,
            scale: 1.03,
            duration: 0.3,
            ease: "power2.out"
        });

    });


    card.addEventListener("mouseleave", () => {

        gsap.to(card, {
            y: 0,
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
        });

    });

});
/* =========================
   SPACE LAB ANIMATIONS
========================= */

const spaceBox = document.querySelector(".space-box");
const interactivePlanet = document.querySelector(".interactive-planet");
const planetSurface = document.querySelector(".planet-surface");
const planetGlow = document.querySelector(".planet-glow");
const planetRingLab = document.querySelector(".planet-ring-lab");

if (spaceBox) {

    /* -------------------------
       SPACE LAB INTRO
    ------------------------- */

    gsap.from(".space-box", {
        scrollTrigger: {
            trigger: ".space-box",
            start: "top 80%"
        },

        scale: 0.85,
        opacity: 0,

        duration: 1.2,

        ease: "power3.out"
    });


    gsap.from(".lab-header", {
        scrollTrigger: {
            trigger: ".lab-header",
            start: "top 85%"
        },

        y: 50,
        opacity: 0,

        duration: 1
    });


    /* -------------------------
       ORBITS
    ------------------------- */

    gsap.to(".orbit-1", {
        rotation: 360,

        duration: 12,

        repeat: -1,

        ease: "none"
    });

    gsap.to(".orbit-2", {
        rotation: -360,

        duration: 20,

        repeat: -1,

        ease: "none"
    });

    gsap.to(".orbit-3", {
        rotation: 360,

        duration: 30,

        repeat: -1,

        ease: "none"
    });


    /* -------------------------
       STERREN
    ------------------------- */

    gsap.to(".lab-star", {

        opacity: 0.2,

        scale: 0.5,

        duration: 1.2,

        repeat: -1,

        yoyo: true,

        stagger: 0.2
    });


    /* -------------------------
       PLANET FLOAT
    ------------------------- */

    gsap.to(interactivePlanet, {

        y: -15,

        duration: 2,

        repeat: -1,

        yoyo: true,

        ease: "sine.inOut"
    });


    /* -------------------------
       MOUSE INTERACTION
    ------------------------- */

    spaceBox.addEventListener("mousemove", (event) => {

        const rect = spaceBox.getBoundingClientRect();

        const mouseX =
            event.clientX - rect.left;

        const mouseY =
            event.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const moveX =
            (mouseX - centerX) / 20;

        const moveY =
            (mouseY - centerY) / 20;

        gsap.to(interactivePlanet, {

            x: moveX,
            y: moveY,

            duration: 0.5,

            ease: "power2.out",

            overwrite: true
        });

        gsap.to(".orbit", {

            x: moveX / 2,
            y: moveY / 2,

            duration: 0.8,

            ease: "power2.out"
        });

    });


    /* -------------------------
       MOUSE LEAVE
    ------------------------- */

    spaceBox.addEventListener("mouseleave", () => {

        gsap.to(interactivePlanet, {

            x: 0,

            duration: 0.8,

            ease: "elastic.out(1, 0.4)"
        });

        gsap.to(".orbit", {

            x: 0,
            y: 0,

            duration: 0.8
        });

    });


    /* -------------------------
       CLICK PLANET
    ------------------------- */

    interactivePlanet.addEventListener("click", () => {

        const animation = gsap.timeline();

        animation
            .to(interactivePlanet, {
                scale: 1.25,
                duration: 0.2
            })

            .to(interactivePlanet, {
                rotation: 360,
                duration: 1.2,
                ease: "power2.out"
            })

            .to(interactivePlanet, {
                scale: 1,
                duration: 0.4,
                ease: "elastic.out(1, 0.5)"
            });

    });


    /* -------------------------
       ROTATE BUTTON
    ------------------------- */

    document
        .getElementById("rotatePlanet")
        .addEventListener("click", () => {

            gsap.to(planetSurface, {

                rotation: "+=360",

                duration: 1.5,

                ease: "power2.inOut"
            });

            gsap.to(planetRingLab, {

                rotation: "+=360",

                duration: 1.5,

                ease: "power2.inOut"
            });

        });


    /* -------------------------
       PULSE BUTTON
    ------------------------- */

    document
        .getElementById("pulsePlanet")
        .addEventListener("click", () => {

            gsap.timeline()

                .to(planetGlow, {

                    scale: 1.8,

                    opacity: 0.8,

                    duration: 0.3
                })

                .to(planetGlow, {

                    scale: 1,

                    opacity: 0.18,

                    duration: 0.8,

                    ease: "power2.out"
                });

        });


    /* -------------------------
       RESET BUTTON
    ------------------------- */

    document
        .getElementById("resetPlanet")
        .addEventListener("click", () => {

            gsap.to(interactivePlanet, {

                x: 0,
                y: 0,
                scale: 1,
                rotation: 0,

                duration: 1,

                ease: "elastic.out(1, 0.4)"
            });

            gsap.to(planetSurface, {

                rotation: 0,

                duration: 0.8
            });

            gsap.to(planetRingLab, {

                rotation: -20,

                duration: 0.8
            });

            gsap.to(planetGlow, {

                scale: 1,
                opacity: 0.18,

                duration: 0.5
            });

        });

}

/* =========================
   SELECT PLANET FOR SPACE LAB
========================= */

const planetButtons =
    document.querySelectorAll(".select-planet");

const labPlanet =
    document.querySelector(".planet-surface");

const labPlanetContainer =
    document.querySelector(".interactive-planet");

const labPlanetName =
    document.querySelector(".planet-label strong");


planetButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const planetName =
            button.dataset.planetName;

        const planetColor =
            button.dataset.planetColor;


        /* Planeet laten verdwijnen */

        gsap.to(labPlanetContainer, {

            scale: 0,

            opacity: 0,

            rotation: 180,

            duration: 0.4,

            ease: "power2.in",

            onComplete: () => {

                /* Nieuwe kleur */

                labPlanet.style.background = `
                    radial-gradient(
                        circle at 30% 25%,
                        #ffffff,
                        ${planetColor} 30%,
                        #16002f 80%
                    )
                `;


                /* Naam veranderen */

                labPlanetName.textContent =
                    planetName.toUpperCase();


                /* Nieuwe planeet laten verschijnen */

                gsap.fromTo(
                    labPlanetContainer,

                    {
                        scale: 0,
                        opacity: 0,
                        rotation: -180
                    },

                    {
                        scale: 1,
                        opacity: 1,
                        rotation: 0,

                        duration: 1,

                        ease: "elastic.out(1, 0.5)"
                    }
                );


                /* Glow aanpassen */

                gsap.to(planetGlow, {

                    background: planetColor,

                    opacity: 0.3,

                    duration: 0.5

                });

            }

        });


        /* Naar Interactive Space Lab scrollen */

        document
            .querySelector("#space-lab")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

});