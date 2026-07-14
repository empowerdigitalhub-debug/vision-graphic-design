// ================================
// COLOUR WAVE DESIGN
// Main JavaScript
// ================================

document.addEventListener("DOMContentLoaded", () => {

    // ================================
    // Sticky Header Shadow
    // ================================

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {
            header.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
        } else {
            header.style.boxShadow = "0 5px 15px rgba(0,0,0,.08)";
        }

    });

    // ================================
    // Smooth Scrolling
    // ================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });

    // ================================
    // Scroll Reveal Animation
    // ================================

    const revealElements = document.querySelectorAll(
        ".service, .about, .portfolio, .cta"
    );

    function revealOnScroll() {

        revealElements.forEach(el => {

            const windowHeight = window.innerHeight;

            const revealTop = el.getBoundingClientRect().top;

            if (revealTop < windowHeight - 100) {

                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
                el.style.transition = "all 0.8s ease";

            }

        });

    }

    revealElements.forEach(el => {

        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";

    });

    window.addEventListener("scroll", revealOnScroll);

    revealOnScroll();

    // ================================
    // Active Navigation
    // ================================

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav ul li a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }

        });

    });

    // ================================
    // Back To Top Button
    // ================================

    const topButton = document.createElement("button");

    topButton.innerHTML = "↑";

    topButton.id = "topButton";

    document.body.appendChild(topButton);

    topButton.style.position = "fixed";
    topButton.style.right = "25px";
    topButton.style.bottom = "25px";
    topButton.style.width = "50px";
    topButton.style.height = "50px";
    topButton.style.border = "none";
    topButton.style.borderRadius = "50%";
    topButton.style.background = "#0d6efd";
    topButton.style.color = "#fff";
    topButton.style.fontSize = "20px";
    topButton.style.cursor = "pointer";
    topButton.style.display = "none";
    topButton.style.zIndex = "1000";

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }

    });

    topButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    // ================================
    // Service Card Hover
    // ================================

    const cards = document.querySelectorAll(".service");

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-10px) scale(1.03)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0)";

        });

    });

    // ================================
    // Dynamic Copyright Year
    // ================================

    const footer = document.querySelector("footer p");

    if (footer) {

        footer.innerHTML =
            `© ${new Date().getFullYear()} Colour Wave Design. All Rights Reserved.`;

    }

});