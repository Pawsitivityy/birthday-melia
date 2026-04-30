document.addEventListener('DOMContentLoaded', () => {
    const heartsContainer = document.getElementById("hearts-container");

    // Floating hearts animation
    function createHeart() {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "❤";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = Math.random() * 18 + 14 + "px";
        heart.style.animationDuration = Math.random() * 4 + 5 + "s";
        heart.style.opacity = Math.random();

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 9000);
    }

    setInterval(createHeart, 600); // generate hearts at intervals
});