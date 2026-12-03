
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get values from the form
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const result = document.getElementById("formMessage");

    // Check empty fields
    if (name === "" || email === "" || message === "") {

        result.textContent = "Please fill in all fields.";
        result.style.color = "red";

        return;
    }

    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        result.textContent = "Please enter a valid email address.";
        result.style.color = "red";

        return;
    }

    // Show validation success
    result.textContent =
        "Your form has been validated successfully! This demo does not send emails.";

    result.style.color = "green";

    // Clear form
    form.reset();

});
