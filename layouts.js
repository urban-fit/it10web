document.addEventListener("DOMContentLoaded", function () {

    const username = document.querySelector('input[type="text"]');
    const password = document.querySelector('input[type="password"]');
    const loginBtn = document.querySelector(".login-btn");

    loginBtn.addEventListener("click", function () {

        if (username.value === "" || password.value === "") {
            alert("Please fill in all fields!");
        }

        else if (username.value === "localminds" && password.value === "54321") {
            alert("Putik kamay tama ohh!!!");
        }

        else {
            alert("Incorrect Boiiiii!!!");
        }

    });

});