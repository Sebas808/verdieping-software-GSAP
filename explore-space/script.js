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

const journeySection = document.querySelector(".journey-section");
const journeyWindow = document.querySelector(".journey-window");
const journeyTrack = document.querySelector(".journey-track");
const journeyShip = document.querySelector(".journey-ship");
const journeyStops = Array.from(document.querySelectorAll(".journey-stop"));
const journeyDestination = document.getElementById("journey-destination");
const journeyDescription = document.getElementById("journey-description");

if (
    !prefersReducedMotion &&
    journeySection &&
    journeyWindow &&
    journeyTrack &&
    journeyShip &&
    journeyStops.length > 0
) {
    let activeStop = -1;

    const journeyScroll = {
        trigger: journeySection,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
            const stopIndex = Math.round(self.progress * (journeyStops.length - 1));

            if (stopIndex !== activeStop) {
                activeStop = stopIndex;
                const stop = journeyStops[stopIndex];
                journeyDestination.textContent = stop.dataset.journeyName;
                journeyDescription.textContent = stop.dataset.journeyCopy;
            }
        }
    };

    gsap.to(journeyTrack, {
        x: () => -(journeyTrack.scrollWidth - journeyWindow.clientWidth),
        ease: "none",
        scrollTrigger: journeyScroll
    });

    gsap.to(journeyShip, {
        x: () => journeyWindow.clientWidth * 0.72,
        ease: "none",
        scrollTrigger: {
            trigger: journeySection,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
            invalidateOnRefresh: true
        }
    });
}

const warpButton = document.getElementById("warpButton");
const warpStatus = document.getElementById("warpStatus");

if (warpButton && warpStatus) {
    warpButton.addEventListener("click", () => {
        const stars = gsap.utils.toArray(".warp-star");
        warpButton.disabled = true;
        warpStatus.textContent = "Wormgat wordt geactiveerd...";

        if (prefersReducedMotion) {
            warpStatus.textContent = "Je bent door het wormgat gereisd!";
            warpButton.disabled = false;
            return;
        }

        gsap.set(stars, { x: 0, y: 0, scale: 1, opacity: 1 });

        const timeline = gsap.timeline({
            onComplete: () => {
                gsap.set(stars, { x: 0, y: 0, scale: 1, opacity: 1 });
                gsap.set(".black-hole-disc", { rotation: -18, scale: 1 });
                warpStatus.textContent = "Je bent door het wormgat gereisd!";
                warpButton.disabled = false;
            }
        });

        timeline
            .to(".black-hole-disc", {
                rotation: 702,
                scale: 1.2,
                duration: 1.4,
                ease: "power2.inOut"
            })
            .to(
                ".black-hole-core",
                {
                    scale: 1.2,
                    duration: 0.6,
                    yoyo: true,
                    repeat: 1
                },
                0.2
            )
            .to(
                stars,
                {
                    x: (index, target) => {
                        const scene = target.closest(".black-hole-scene");
                        return scene.clientWidth / 2 - target.offsetLeft;
                    },
                    y: (index, target) => {
                        const scene = target.closest(".black-hole-scene");
                        return scene.clientHeight / 2 - target.offsetTop;
                    },
                    scale: 0,
                    opacity: 0,
                    duration: 1.1,
                    stagger: 0.04,
                    ease: "power2.in"
                },
                0.3
            );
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
