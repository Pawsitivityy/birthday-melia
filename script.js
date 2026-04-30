const surpriseBtn = document.getElementById("surpriseBtn");
const popup = document.getElementById("popup");
const closeBtn = document.getElementById("closeBtn");
const heartsContainer = document.getElementById("hearts-container");

surpriseBtn.addEventListener("click", () => {
  // Pindah halaman ke halaman menu
  window.location.href = "menu.html";
});

closeBtn.addEventListener("click", () => {
  popup.classList.remove("show");
});

popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.classList.remove("show");
  }
});

// Floating hearts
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

setInterval(createHeart, 500);