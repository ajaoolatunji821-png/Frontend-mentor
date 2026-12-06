const form = document.getElementById("signupForm");

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const password = document.getElementById("password");

const errors = document.querySelectorAll(".error");

const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener("submit", function(e) {
    e.preventDefault();

    errors.forEach(error => {
    error.textContent = "";
    });

    [firstName, lastName, email, password].forEach(input => {
    input.classList.remove("invalid");
    });

    if (firstName.value.trim() === "") {
        errors[0].textContent = "First Name cannot be empty";
        firstName.classList.add("invalid");
    }

    if (lastName.value.trim() === "") {
        errors[1].textContent = "Last Name cannot be empty";
        lastName.classList.add("invalid");
    }

    if (email.value.trim() === "") {
        errors[2].textContent = "Email Address cannot be empty";
        email.classList.add("invalid");
    } else if (!pattern.test(email.value)) {
        errors[2].textContent = "Looks like this is not an email";
        email.placeholder = "Example@gmail.com";
        email.classList.add("invalid");
    }
    if (password.value.trim() === "") {
        errors[3].textContent = "Password cannot be empty";
        password.classList.add("invalid");
    }
});