
const navLinks = document.querySelectorAll("nav a");
const contactForm = document.getElementById("contactForm");
const changeTextBtn = document.getElementById("changeTextBtn");
const heroMessage = document.getElementById("heroMessage");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");
    });
});

changeTextBtn.addEventListener("click", function() {
    heroMessage.textContent = "Let's create something amazing with RupaRoute!";
});

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you, " + name + "! Your message has been received.");

    contactForm.reset();
});

window.addEventListener("load", function() {
    alert("Welcome to RupaRoute!");
});
