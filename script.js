
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
});

const links = document.querySelectorAll(".nav-links a");

links.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


const enquiryForm = document.getElementById("bikeEnquiryForm");

enquiryForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!enquiryForm.checkValidity()) {
        enquiryForm.reportValidity();
        return;
    }

    const customerName = document.getElementById("customerName").value;

    alert(
        `Thank you, ${customerName}! Your enquiry details are ready.`
    );

    enquiryForm.reset();

});

// Automatically update footer year

document.getElementById("currentYear").textContent =
    new Date().getFullYear();






// ===========================
// SCROLL REVEAL ANIMATION
// ===========================

document.addEventListener("DOMContentLoaded", () => {

    const revealElements = document.querySelectorAll(
        ".cm-section-heading, " +
        ".cm-intro-content, " +
        ".cm-intro-image, " +
        ".cm-feature-card, " +
        ".cm-split-content > div, " +
        ".cm-benefit-card, " +
        ".cm-bike-card, " +
        ".cm-guide-card, " +
        ".cm-guide-note, " +
        ".cm-price-content, " +
        ".cm-price-factors, " +
        ".cm-affordable-box, " +
        ".cm-dealer-image, " +
        ".cm-dealer-content, " +
        ".cm-faq-item, " +
        ".cm-final-cta-inner"
    );

    revealElements.forEach((element) => {

        if (element.matches(
            ".cm-intro-image, .cm-bike-card, .cm-dealer-image"
        )) {
            element.classList.add("reveal-image");
        } else {
            element.classList.add("reveal");
        }

    });

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach((element) => {
        observer.observe(element);
    });

});
