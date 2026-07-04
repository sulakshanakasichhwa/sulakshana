// ======================================================
// ÉLITE TIME - Luxury Watch Website
// script.js
// ======================================================

// Mobile Navigation

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

}

// Close mobile menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        if (window.innerWidth <= 768) {
            navLinks.classList.remove("active");
        }

    });

});

// ===========================
// Sticky Navbar
// ===========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.padding = "12px 0";
        navbar.style.transition = "0.3s";

    } else {

        navbar.style.padding = "20px 0";

    }

});

// ===========================
// Reveal on Scroll
// ===========================

const revealElements = document.querySelectorAll(
    ".card, .feature, .review, .member, .value-card, .timeline-item, .faq-item"
);

function revealOnScroll() {

    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(el => {

        const top = el.getBoundingClientRect().top;

        if (top < triggerBottom) {

            el.style.opacity = "1";
            el.style.transform = "translateY(0)";

        }

    });

}

// Initial Styles

revealElements.forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "all .7s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// ===========================
// Newsletter Form
// ===========================

const newsletterForm = document.querySelector(".newsletter form");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const email = this.querySelector("input").value.trim();

        if (email === "") {

            alert("Please enter your email.");

            return;

        }

        alert("Thank you for subscribing!");

        this.reset();

    });

}

// ===========================
// Contact Form
// ===========================

const contactForm = document.querySelector(".contact-form form");

if (contactForm) {

    contactForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const inputs = this.querySelectorAll("input, textarea");

        let valid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {

                valid = false;

            }

        });

        if (!valid) {

            alert("Please fill in all fields.");

            return;

        }

        alert("Your message has been sent successfully!");

        this.reset();

    });

}

// ===========================
// Active Navigation
// ===========================

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(link => {

    const href = link.getAttribute("href");

    if (href === currentPage) {

        link.classList.add("active");

    }

});

// ===========================
// Smooth Button Click
// ===========================

const exploreBtn = document.querySelector(".btn");

if (exploreBtn) {

    exploreBtn.addEventListener("click", function(e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

}

// ===========================
// Console Message
// ===========================

console.log("ÉLITE TIME Website Loaded Successfully");