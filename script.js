document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let message = document.getElementById("message");
    let successMsg = document.querySelector(".success-msg");

    let isValid = true;

    // Reset errors
    document.querySelectorAll(".error").forEach(e => e.textContent = "");

    // Name validation
    if (name.value.trim() === "") {
        name.nextElementSibling.textContent = "Name is required";
        isValid = false;
    }

    // Email validation (regex)
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
        email.nextElementSibling.textContent = "Enter a valid email";
        isValid = false;
    }

    // Message validation
    if (message.value.trim() === "") {
        message.nextElementSibling.textContent = "Message is required";
        isValid = false;
    }

    if (isValid) {
        successMsg.textContent = "Form submitted successfully!";
    } else {
        successMsg.textContent = "";
    }
});
