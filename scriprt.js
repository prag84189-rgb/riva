
// ==============================
// NAVBAR SCROLL EFFECT
// ==============================

const navbar = document.getElementById("navbar");
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

    if (window.scrollY > 400) {
        backTop.classList.add("show");
    } else {
        backTop.classList.remove("show");
    }

});


// ==============================
// SCROLL REVEAL
// ==============================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        } else {
            // Animasi kembali ketika scroll ke atas
            entry.target.classList.remove("active");
        }

    });

}, {
    threshold: 0.15,
    rootMargin: "0px 0px -40px 0px"
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// ==============================
// SCROLLSPY NAVBAR
// ==============================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const currentId = entry.target.getAttribute("id");

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + currentId) {
                    link.classList.add("active");
                }

            });

        }

    });

}, {
    threshold: 0.35
});

sections.forEach(section => {
    sectionObserver.observe(section);
});


// ==============================
// CLOSE NAVBAR AFTER CLICK
// ==============================

const navItems = document.querySelectorAll(".navbar-nav .nav-link");

navItems.forEach(link => {

    link.addEventListener("click", () => {

        const navMenu = document.getElementById("navMenu");

        if (navMenu.classList.contains("show")) {

            bootstrap.Collapse.getOrCreateInstance(navMenu).hide();

        }

    });

});


// ==============================
// CURSOR GLOW EFFECT
// ==============================

const cursorGlow = document.querySelector(".cursor-glow");

if (window.matchMedia("(pointer: fine)").matches) {

    window.addEventListener("mousemove", (event) => {

        cursorGlow.style.left = event.clientX + "px";
        cursorGlow.style.top = event.clientY + "px";

    });

} else {

    cursorGlow.style.display = "none";

}


// ==============================
// HERO MOUSE PARALLAX
// ==============================

const heroVisual = document.querySelector(".hero-visual");
const heroImage = document.querySelector(".hero-image");

if (window.matchMedia("(pointer: fine)").matches) {

    heroVisual.addEventListener("mousemove", (event) => {

        const rect = heroVisual.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const moveX = (x - rect.width / 2) / 25;
        const moveY = (y - rect.height / 2) / 25;

        heroImage.style.transform =
            `rotate(0deg) translate(${moveX}px, ${moveY}px)`;

    });

    heroVisual.addEventListener("mouseleave", () => {

        heroImage.style.transform = "rotate(3deg)";

    });

}


// ==============================
// SKILL BAR ANIMATION
// ==============================

const skillSection = document.querySelector("#skills");
const skillBars = document.querySelectorAll(".skill-progress");

const skillObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            skillBars.forEach(bar => {
                bar.style.width = bar.dataset.width;
            });

        } else {

            // Reset ketika keluar viewport
            skillBars.forEach(bar => {
                bar.style.width = "0";
            });

        }

    });

}, {
    threshold: 0.3
});

skillObserver.observe(skillSection);


// ==============================
// PROJECT HOVER EFFECT
// ==============================

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {

    card.addEventListener("mousemove", (event) => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty("--mouse-x", x + "px");
        card.style.setProperty("--mouse-y", y + "px");

    });

});


// ==============================
// SMOOTH BACK TO TOP
// ==============================

backTop.addEventListener("click", (event) => {

    event.preventDefault();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ==============================
// CURRENT YEAR
// ==============================

console.log("FRAME STUDIO Portfolio Loaded Successfully!");
