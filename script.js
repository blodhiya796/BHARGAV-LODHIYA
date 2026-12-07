
// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });
}


// LIGHT AND DARK MODE

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
    document.body.classList.toggle("dark-mode", theme === "dark");

    if (themeToggle) {
        themeToggle.textContent =
            theme === "dark" ? "☀️ Light" : "🌙 Dark";
    }
}

const savedTheme = localStorage.getItem("royalJewelsTheme") || "light";
applyTheme(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        const nextTheme = document.body.classList.contains("dark-mode")
            ? "light"
            : "dark";

        localStorage.setItem("royalJewelsTheme", nextTheme);
        applyTheme(nextTheme);
    });
}


// FORM VALIDATION

document.querySelectorAll("form").forEach(function (form) {

    // Create an error message directly below every input
    const fields = form.querySelectorAll("input, textarea");

    fields.forEach(function (field) {
        const error = document.createElement("small");
        error.className = "field-error";
        error.setAttribute("aria-live", "polite");
        field.insertAdjacentElement("afterend", error);

        field.addEventListener("input", function () {
            validateField(field);
            if (field.id === "password") {
                const confirm = document.getElementById("confirmPassword");
                if (confirm && confirm.value) validateField(confirm);
            }
            if (field.id === "confirmPassword") validateField(field);
        });

        field.addEventListener("blur", function () {
            validateField(field);
        });
    });


    function showError(field, message) {
        const error = field.nextElementSibling;

        if (error && error.classList.contains("field-error")) {
            error.textContent = message;
        }

        field.classList.toggle("invalid-field", message !== "");
    }


    function validateField(field) {
        let error = "";
        const value = field.value.trim();

        if (field.required && value === "") {
            error = "This field is required.";
        }
        else if (field.type === "email" && value !== "" && !field.validity.valid) {
            error = "Please enter a valid email address.";
        }
        else if (field.type === "tel" && value !== "" && !/^[0-9]{10}$/.test(value)) {
            error = "Enter a valid 10 digit phone number.";
        }
        else if (field.type === "password" && value !== "" && value.length < 6) {
            error = "Password must contain at least 6 characters.";
        }

        if (field.id === "confirmPassword" && value !== "") {
            const password = document.getElementById("password");

            if (password && value !== password.value) {
                error = "Passwords do not match.";
            }
        }

        showError(field, error);
        return error === "";
    }


    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let isValid = true;

        fields.forEach(function (field) {
            if (!validateField(field)) {
                isValid = false;
            }
        });

        const message = form.querySelector(".message");

        if (!isValid) {
            if (message) {
                message.style.color = "#e53935";
                message.textContent = "Please correct the errors above.";
            }
            return;
        }

        if (form.id === "registerForm") {
            if (message) {
                message.style.color = "green";
                message.textContent = "Registration form submitted successfully! (Demo only)";
            }
        }
        else if (form.id === "loginForm") {
            if (message) {
                message.style.color = "green";
                message.textContent = "Login form validated successfully! (Demo only)";
            }
        }
        else if (form.id === "contactForm") {
            if (message) {
                message.style.color = "green";
                message.textContent = "Your message is ready! (Demo only)";
            }
        }
    });

});


// COLLECTION PRODUCT BUTTONS

document.querySelectorAll(".product-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        const productName = button.dataset.name;
        alert("You selected: " + productName);
    });
});
