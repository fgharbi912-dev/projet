// hdhy el INSCRIPTION


var registerForm = document.querySelector("#register-form");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        var name = document.querySelector("#register-name").value;
        var email = document.querySelector("#register-email").value;
        var password = document.querySelector("#register-password").value;
        var confirmPassword = document.querySelector("#confirm-password").value;

        var users = JSON.parse(localStorage.getItem("users")) || [];

        if (password !== confirmPassword) {
            document.querySelector("#register-status").textContent =
                "Les mots de passe ne correspondent pas.";
        } else {
            var found = false;

            for (var i = 0; i < users.length; i++) {
                if (users[i].email === email) {
                    found = true;
                }
            }

            if (found) {
                document.querySelector("#register-status").textContent =
                    "Cet email existe déjà.";
            } else {
                var user = {
                    name: name,
                    email: email,
                    password: password
                };

                users.push(user);

                localStorage.setItem("users", JSON.stringify(users));

                document.querySelector("#register-status").textContent =
                    "Inscription réussie !";

                registerForm.reset();
            }
        }
    });
}


// hdhy el CONNEXION


var loginForm = document.querySelector("#login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        var email = document.querySelector("#login-email").value;
        var password = document.querySelector("#login-password").value;

        var users = JSON.parse(localStorage.getItem("users")) || [];

        var found = false;

        for (var i = 0; i < users.length; i++) {
            if (users[i].email === email &&
                users[i].password === password) {
                found = true;
            }
        }

        if (found) {
            document.querySelector("#login-status").textContent =
                "Connexion réussie !";
        } else {
            document.querySelector("#login-status").textContent =
                "Email ou mot de passe incorrect.";
        }
    });
}


// hdhy el  RESERVATION


var reservationForm = document.querySelector("#reservation-form");

if (reservationForm) {
    reservationForm.addEventListener("submit", function(event) {
        event.preventDefault();

        var name = document.querySelector("#full-name").value;
        var email = document.querySelector("#email").value;
        var phone = document.querySelector("#phone").value;
        var type = document.querySelector("#reservation-type").value;
        var destination = document.querySelector("#destination").value;
        var date = document.querySelector("#date").value;
        var people = document.querySelector("#people").value;
        var message = document.querySelector("#message").value;

        var reservation = {
            name: name,
            email: email,
            phone: phone,
            type: type,
            destination: destination,
            date: date,
            people: people,
            message: message
        };

        var reservations =
            JSON.parse(localStorage.getItem("reservations")) || [];

        reservations.push(reservation);

        localStorage.setItem(
            "reservations",
            JSON.stringify(reservations)
        );

        document.querySelector("#reservation-message").textContent =
            "Réservation enregistrée avec succès !";

        reservationForm.reset();
    });
}


// hdhy el  CONTACT


var contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        var name = document.querySelector("#contact-name").value;
        var email = document.querySelector("#contact-email").value;
        var subject = document.querySelector("#subject").value;
        var message = document.querySelector("#contact-message").value;

        var contact = {
            name: name,
            email: email,
            subject: subject,
            message: message
        };

        var messages =
            JSON.parse(localStorage.getItem("messages")) || [];

        messages.push(contact);

        localStorage.setItem(
            "messages",
            JSON.stringify(messages)
        );

        document.querySelector("#contact-status").textContent =
            "Votre message a été envoyé avec succès !";

        contactForm.reset();
    });
}


// w hdhy leli yfarkes ala destination

var searchInput = document.querySelector("#destination-search");
var regionSelect = document.querySelector("#region");

function searchDestinations() {

    var cards = document.querySelectorAll(".card");

    var searchText = "";

    if (searchInput) {
        searchText = searchInput.value.toLowerCase();
    }

    var selectedRegion = "all";

    if (regionSelect) {
        selectedRegion = regionSelect.value;
    }

    for (var i = 0; i < cards.length; i++) {

        var cardText = cards[i].textContent.toLowerCase();

        var searchMatch = cardText.indexOf(searchText) !== -1;

        var regionMatch = true;

        if (selectedRegion !== "all") {
            regionMatch =
                cardText.indexOf(selectedRegion.toLowerCase()) !== -1;
        }

        if (searchMatch && regionMatch) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

if (searchInput) {
    searchInput.addEventListener("keyup", searchDestinations);
}

if (regionSelect) {
    regionSelect.addEventListener("change", searchDestinations);
}