/* Global constants in SNAKE_CASE */
const SCROLL_THRESHOLD = 0.15;
const MAX_TILT_DEGREES = 20;

/* Initialize scripts when DOM is ready */
document.addEventListener("DOMContentLoaded", () => {
    setupMobileMenu();
    setupScrollAnimations();
    setupHeroCardTilt();
    setupResponsiveParallax();
});

/* Mobile hamburger menu toggle */
function setupMobileMenu() {
    const openButton = document.getElementById("open-menu-button");
    const closeButton = document.getElementById("close-menu-button");
    const menuList = document.getElementById("main-menu");

    if (!openButton || !closeButton || !menuList) {
        return;
    }

    openButton.addEventListener("click", () => {
        menuList.classList.add("is-open");
        openButton.setAttribute("aria-expanded", "true");
    });

    closeButton.addEventListener("click", () => {
        menuList.classList.remove("is-open");
        openButton.setAttribute("aria-expanded", "false");
    });

    menuList.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menuList.classList.remove("is-open");
            openButton.setAttribute("aria-expanded", "false");
        });
    });
}

/* Responsive scroll reveal animations */
function setupScrollAnimations() {
    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    if (revealElements.length === 0) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: SCROLL_THRESHOLD }
    );

    revealElements.forEach((element) => observer.observe(element));
}

/* Interactive 3D tilt on hero Joker card */
function setupHeroCardTilt() {
    const heroCard = document.getElementById("hero-joker-card");
    if (!heroCard) {
        return;
    }

    heroCard.addEventListener("mousemove", (event) => {
        const bounds = heroCard.getBoundingClientRect();
        const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
        const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;
        const rotateX = (-offsetY * MAX_TILT_DEGREES).toFixed(2);
        const rotateY = (offsetX * MAX_TILT_DEGREES).toFixed(2);

        heroCard.style.animation = "none";
        heroCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.06)`;
    });

    heroCard.addEventListener("mouseleave", () => {
        heroCard.style.transform = "";
        heroCard.style.animation = "";
    });
}

/* Responsive parallax fallback for mobile viewports */
function setupResponsiveParallax() {
    const parallaxStages = document.querySelectorAll(".parallax-stage");
    if (parallaxStages.length === 0) {
        return;
    }

    window.addEventListener("scroll", () => {
        if (window.innerWidth < 768) {
            parallaxStages.forEach((stage) => {
                const speed = Number(stage.dataset.parallaxSpeed) || 0.3;
                const rect = stage.getBoundingClientRect();
                const offset = rect.top * speed;
                stage.style.backgroundPositionY = `${offset}px`;
            });
        }
    });
}