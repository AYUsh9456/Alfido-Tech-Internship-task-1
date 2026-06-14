// =========================
// Typing Animation
// =========================

const text = "Frontend Developer | Web Designer | Prodigy InfoTech Intern";
const typingElement = document.querySelector(".typing");

let index = 0;

function typeEffect() {

    if (index < text.length) {

        typingElement.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect, 80);

    }

}

typeEffect();


// =========================
// Scroll Reveal Animation
// =========================

function revealSections() {

    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((element) => {

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();


// =========================
// Navbar Scroll Effect
// =========================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector("nav");

    if (window.scrollY > 50) {

        navbar.style.background =
            "rgba(15,23,42,0.95)";

        navbar.style.boxShadow =
            "0 4px 20px rgba(0,0,0,0.4)";

    } else {

        navbar.style.background =
            "rgba(255,255,255,0.05)";

        navbar.style.boxShadow = "none";

    }

});


// =========================
// Active Navigation Link
// =========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active-link");

        if (
            link.getAttribute("href")
            === "#" + current
        ) {

            link.classList.add("active-link");

        }

    });

});


// =========================
// Button Hover Glow
// =========================

const buttons = document.querySelectorAll(".buttons a");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.boxShadow =
            "0 0 25px #38bdf8";

    });

    button.addEventListener("mouseleave", () => {

        button.style.boxShadow = "none";

    });

});


// =========================
// Page Load Animation
// =========================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});