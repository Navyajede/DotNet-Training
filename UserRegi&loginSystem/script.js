
// REGISTRATION FORM

let registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get registration details
        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        // Validate password
        if (password !== confirmPassword) {

            alert("Passwords do not match!");
            return;

        }

        // Create user object
        let user = {
            name: name,
            email: email,
            password: password
        };

        // Store user information
        localStorage.setItem("user", JSON.stringify(user));

        alert("Registration Successful!");

        // Redirect to login page
        window.location.href = "login.html";

    });

}


// LOGIN FORM

let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get login details
        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;

        // Retrieve registered user
        let storedUser = localStorage.getItem("user");

        // Check whether user exists
        if (storedUser === null) {

            alert("No registered user found! Please register first.");
            return;

        }

        // Convert JSON string into object
        let user = JSON.parse(storedUser);

        // Validate login credentials
        if (email === user.email && password === user.password) {

            alert("Login Successful! Welcome " + user.name);

            window.location.href = "home.html";

        } else {

            alert("Invalid Email or Password!");

        }

    });

}
