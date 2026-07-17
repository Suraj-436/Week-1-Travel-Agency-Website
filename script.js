// ------------------------------
// Mobile Navigation
// ------------------------------

const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {
    navbar.classList.toggle("active");
});


// ------------------------------
// Contact Form Validation
// ------------------------------

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const destination = document.getElementById("destination").value.trim();
    const message = document.getElementById("message").value.trim();

    if (
        name === "" ||
        email === "" ||
        destination === "" ||
        message === ""
    ) {
        alert("Please fill in all the fields.");
        return;
    }

    alert("Thank you for contacting WanderWorld Travel!");

    contactForm.reset();
});