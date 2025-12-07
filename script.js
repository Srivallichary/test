const button = document.getElementById("checkBtn");
const input = document.getElementById("nameInput");
const result = document.getElementById("result");
const heartContainer = document.getElementById("heart-container");

button.addEventListener("click", () => {
    const name = input.value.trim().toLowerCase();

    if (!name) {
        result.textContent = "Please type a name!";
        result.style.color = "red";
        return;
    }

    if (name === "srivalli") {
        result.textContent = "Correct! ❤️ Your soulmate is Srivalli!";
        result.style.color = "hotpink";
        launchHearts();
    } else {
        result.textContent = "Wrong guess 😘 Try again!";
        result.style.color = "purple";
    }
});

// HEART ANIMATION
function launchHearts() {
    for (let i = 0; i < 30; i++) {
        createHeart();
    }
}

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "80vh";

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 2000);
}
