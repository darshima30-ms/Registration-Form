const passwordInput = document.getElementById("password");

passwordInput.addEventListener("input", function() {

    const pattern =
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@$!%*?&]).{8,}$/;

    if (!pattern.test(passwordInput.value)) {

        document.getElementById("passwordError").textContent =
        "Invalid password! Please check the requirements.";

    } else {

        document.getElementById("passwordError").textContent =
        "";

    }
});