// GET HTML ELEMENTS

const themeBtn = document.getElementById("themeBtn");

const menuBtn = document.getElementById("menuBtn");

const navbar = document.getElementById("navbar");


// DARK AND LIGHT THEME

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {

        themeBtn.textContent = "☾";

    } else {

        themeBtn.textContent = "☀";

    }

});


// MOBILE MENU OPEN AND CLOSE

menuBtn.addEventListener("click", function() {

    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {

        menuBtn.textContent = "✕";

    } else {

        menuBtn.textContent = "☰";

    }

});


// CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("active");

        menuBtn.textContent = "☰";

    });

});


// AUTOMATIC CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();