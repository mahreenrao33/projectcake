// Demo login details
const correctUsername = "Mahreen";
const correctPassword = "Mahreen";

const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("errorMessage");
const loginScreen = document.getElementById("loginScreen");
const website = document.getElementById("website");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (
        usernameInput.value.trim() === correctUsername &&
        passwordInput.value === correctPassword
    ) {
        loginScreen.style.display = "none";
        website.classList.remove("hidden");
    } else {
        errorMessage.textContent = "Wrong login name or password. Please try again.";
        passwordInput.value = "";
        passwordInput.focus();
    }
});
