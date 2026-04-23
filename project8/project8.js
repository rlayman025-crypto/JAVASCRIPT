const form = document.querySelector("#myForm");
const phoneRegex = /^(06|07|05)\d{8}$/;
const usernameRegex = /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/;
const cinRegex = /^[A-Z ]{2}\d{6}$/;
const usernameError = document.getElementById("usernameError");
const cinError = document.getElementById("cinError");
const phoneError = document.getElementById("phoneError");
const submitButton = document.getElementById("submit_button");

submitButton.addEventListener("click", function(e) {
    e.preventDefault();
    const username = document.querySelector("#username").value;
    const cin = document.querySelector("#cin").value;
    const phone = document.querySelector("#phone").value;

    usernameError.textContent = "";
    cinError.textContent = "";
    phoneError.textContent = "";

    if (!phoneRegex.test(phone)) {
        phoneError.textContent = "Invalid phone number";
    }

    if (!usernameRegex.test(username)) {
        usernameError.textContent = "Invalid username";
    }

    if (!cinRegex.test(cin)) {
        cinError.textContent = "Invalid CIN";
    }
});
