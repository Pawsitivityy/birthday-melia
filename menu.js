document.addEventListener("DOMContentLoaded", () => {
  const menuItems = document.querySelectorAll(".menu-item");
  const heartsContainer = document.getElementById("hearts-container");

  menuItems.forEach(item => {
    item.addEventListener("mouseenter", () => {
      item.style.transform = "translateY(-8px) scale(1.03)";
    });

    item.addEventListener("mouseleave", () => {
      item.style.transform = "";
    });
  });

  menuItems.forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const target = item.getAttribute("href");

      document.body.style.opacity = "0.96";
      document.body.style.transition = "all 0.35s ease";

      setTimeout(() => {
        window.location.href = target;
      }, 250);
    });
  });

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
});