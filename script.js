
// ======================================
// PORTFOLIO JAVASCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. REVEAL ANIMATION
    const revealElements = document.querySelectorAll(
        ".section, .project-card, .skill-card, .code-card"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });


    // 2. ACTIVE NAVIGATION
    const navLinks = document.querySelectorAll(".navbar nav a");

    const sections = document.querySelectorAll(
        "section[id]"
    );

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                "#" + currentSection
            ) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    updateActiveNavigation();


    // 3. AUTOMATIC COPYRIGHT YEAR
    const footerText = document.querySelector("footer p");

    if (footerText) {
        footerText.textContent =
            `© ${new Date().getFullYear()} My Portfolio. Built with passion.`;
    }


    // 4. SCROLL TO TOP WHEN LOGO IS CLICKED
    const logo = document.querySelector(".logo");

    if (logo) {
        logo.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // 5. PROJECT CARD INTERACTION
    const projectCards = document.querySelectorAll(
        ".project-card"
    );

    projectCards.forEach((card, index) => {

        card.style.transitionDelay = `${index * 100}ms`;

    });


    console.log("Portfolio JavaScript loaded successfully!");

});
