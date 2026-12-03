
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const result = document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {
        result.textContent = "Please fill all fields.";
        result.style.color = "red";
    } else {
        result.textContent = "Thank you! Your form is valid.";
        result.style.color = "green";
        form.reset();
    }
});
