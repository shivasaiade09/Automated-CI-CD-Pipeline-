```javascript
/* =========================
   TYPING EFFECT
========================= */

const typingElement = document.getElementById("typing");

const words = [
    "Engineer",
    "Learner",
    "Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex === words.length) {
                wordIndex = 0;
            }

        }
    }

    setTimeout(typeEffect, deleting ? 60 : 100);
}

typeEffect();


/* =========================
   MOBILE MENU
========================= */

const menuButton = document.getElementById("menu-btn");
const navigation = document.querySelector("nav");

menuButton.addEventListener("click", function () {

    if (navigation.style.display === "flex") {

        navigation.style.display = "none";

    } else {

        navigation.style.display = "flex";
        navigation.style.flexDirection = "column";
        navigation.style.position = "absolute";
        navigation.style.top = "70px";
        navigation.style.right = "5%";
        navigation.style.background = "#0f172a";
        navigation.style.padding = "20px";
        navigation.style.borderRadius = "10px";

    }

});
```
