const heart = document.getElementById("heart");
const heartContainer = document.getElementById("heart-container");
const letterContainer = document.getElementById("letter-container");

heart.addEventListener("click", () => {
    heartContainer.classList.add("is-hidden");
    letterContainer.classList.add("is-open");
});