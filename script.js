
// ADMIN LOGIN INFORMATION

const ADMIN_USERNAME = "Rogemae";
const ADMIN_PASSWORD = "080902";

// LOGIN FUNCTION

document.getElementById("loginForm").addEventListener(
    "submit", function(event) {

    event.preventDefault();

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value;

    const error =
        document.getElementById("loginError");

    if (
        username === ADMIN_USERNAME &&
        password === ADMIN_PASSWORD
    ) {
        sessionStorage.setItem("isLoggedIn", "true");

        document.getElementById("loginPage").style.display = "none";

        document.getElementById("mainSystem").style.display = "block";

        error.textContent = "";

        updateDashboard();
        displayResidents();

    } else {
        error.textContent =
            "Invalid username or password!";
    }
});

// SHOW AND HIDE PASSWORD

function togglePassword() {
    const password =
        document.getElementById("password");

    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}

// LOGOUT FUNCTION

function logout() {

    const confirmLogout = confirm(
        "Are you sure you want to logout?"
    );

    if (confirmLogout) {

        sessionStorage.removeItem("isLoggedIn");

        document.getElementById("mainSystem").style.display = "none";

        document.getElementById("loginPage").style.display = "flex";

        document.getElementById("loginForm").reset();

        document.getElementById("loginError").textContent = "";

        showSection("dashboard");
    }
}

// CHECK LOGIN SESSION

window.addEventListener("DOMContentLoaded", function() {

    if (sessionStorage.getItem("isLoggedIn") === "true") {

        document.getElementById("loginPage").style.display = "none";

        document.getElementById("mainSystem").style.display = "block";

        updateDashboard();
        displayResidents();

    } else {

        document.getElementById("loginPage").style.display = "flex";

        document.getElementById("mainSystem").style.display = "none";
    }
});
