/* =========================
   TYPING EFFECT
========================= */

const typing = document.getElementById("typing");

const words = [
    "Engineer",
    "Learner",
    "Enthusiast"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;


function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent =
            currentWord.substring(
                0,
                characterIndex + 1
            );

        characterIndex++;

        if (characterIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;
        }

    } else {

        typing.textContent =
            currentWord.substring(
                0,
                characterIndex - 1
            );

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex === words.length) {
                wordIndex = 0;
            }

        }

    }

    setTimeout(
        typeEffect,
        deleting ? 60 : 100
    );
}


typeEffect();


/* =========================
   MOBILE MENU
========================= */

const menuButton =
    document.getElementById("menu-btn");

const navbar =
    document.getElementById("navbar");


menuButton.addEventListener(
    "click",
    function () {

        navbar.classList.toggle("active");

    }
);


/* =========================
   CLOSE MOBILE MENU
========================= */

const navLinks =
    document.querySelectorAll("#navbar a");


navLinks.forEach(
    function (link) {

        link.addEventListener(
            "click",
            function () {

                navbar.classList.remove("active");

            }
        );

    }
);
