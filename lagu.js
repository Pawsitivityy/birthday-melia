const audioPlayer = document.getElementById("audioPlayer");
const progressBar = document.getElementById("progressBar");
const playPauseBtn = document.getElementById("playPauseBtn");
const restartBtn = document.getElementById("restartBtn");
const muteBtn = document.getElementById("muteBtn");
const volumeBar = document.getElementById("volumeBar");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const lyricsBox = document.getElementById("lyricsBox");
const nowPlayingLine = document.getElementById("nowPlayingLine");
const heartsContainer = document.getElementById("hearts-container");

/*
  Isi "text" di bawah ini dengan lirik lengkap milikmu sendiri.
  Format:
  { time: detik, text: "baris lirik" }

  time = waktu mulai baris lirik muncul
*/
const lyricsData = [
  { time: 0, text: "[Intro]" },
  { time: 2, text: "One, two" },
  { time: 4, text: "One, two, three" },

  { time: 8, text: "[Verse 1]" },
  { time: 10, text: "Like water in the desert..." },
  { time: 16, text: "Impossible to find..." },
  { time: 22, text: "But you found me when I was broken..." },
  { time: 29, text: "Put me back together, gave me life..." },
  { time: 36, text: "Like a flower in the concrete..." },
  { time: 42, text: "So beautiful and rare..." },
  { time: 48, text: "You gave me hope when I was empty..." },
  { time: 55, text: "Walked me through the fire, you were there..." },

  { time: 64, text: "[Chorus]" },
  { time: 66, text: "You're the sun to the moon..." },
  { time: 72, text: "You're my ocean painted blue..." },
  { time: 79, text: "You, I'm nothing without you..." },
  { time: 86, text: "(Without you, without you)..." },

  { time: 92, text: "[Verse 2]" },
  { time: 94, text: "Like an angel in a nightmare..." },
  { time: 101, text: "You opened up my eyes..." },
  { time: 108, text: "Lookin' in all the wrong places..." },
  { time: 115, text: "You're the one I needed this whole time..." },

  { time: 125, text: "[Chorus]" },
  { time: 127, text: "You're the sun to the moon..." },
  { time: 133, text: "You're my ocean painted blue..." },
  { time: 140, text: "You, I'm nothing without you..." },
  { time: 147, text: "You're the light in the dark..." },
  { time: 154, text: "You're the arrow through my heart..." },
  { time: 161, text: "You, I'm nothing without you..." },
  { time: 169, text: "I'm nothing without you..." },

  { time: 177, text: "[Bridge]" },
  { time: 179, text: "I'm nothing without you..." },
  { time: 186, text: "You're the air in my lungs..." },
  { time: 193, text: "You're the veins to my blood..." },
  { time: 199, text: "Yeah, you, I'm nothing without you..." },

  { time: 206, text: "[Final Chorus]" },
  { time: 208, text: "You're the sun to the moon..." },
  { time: 214, text: "You're my ocean painted blue..." },
  { time: 221, text: "You, I'm nothing without you..." },
  { time: 228, text: "You're the light in the dark..." },
  { time: 235, text: "You're the arrow through my heart..." },
  { time: 242, text: "You, I'm nothing without you..." },
  { time: 250, text: "I'm nothing without you..." }
];

function formatTime(time) {
  const mins = Math.floor(time / 60);
  const secs = Math.floor(time % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function renderLyrics() {
  lyricsBox.innerHTML = "";
  lyricsData.forEach((line, index) => {
    const div = document.createElement("div");
    div.className = "lyric-line";
    div.dataset.index = index;
    div.dataset.time = line.time;
    div.textContent = line.text;
    lyricsBox.appendChild(div);
  });
}

function updatePlayButton() {
  playPauseBtn.textContent = audioPlayer.paused ? "▶" : "❚❚";
}

function updateProgress() {
  if (!audioPlayer.duration) return;

  const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
  progressBar.value = progress;

  currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
  durationEl.textContent = formatTime(audioPlayer.duration);
}

function highlightLyrics() {
  const current = audioPlayer.currentTime;
  const lines = document.querySelectorAll(".lyric-line");

  let activeIndex = 0;

  lyricsData.forEach((line, index) => {
    if (current >= line.time) {
      activeIndex = index;
    }
  });

  lines.forEach((line, index) => {
    line.classList.toggle("active", index === activeIndex);
  });

  if (lyricsData[activeIndex]) {
    nowPlayingLine.textContent = lyricsData[activeIndex].text;
  }

  const activeLine = lines[activeIndex];
  if (activeLine) {
    const containerTop = lyricsBox.scrollTop;
    const containerHeight = lyricsBox.clientHeight;
    const lineTop = activeLine.offsetTop;
    const lineHeight = activeLine.clientHeight;

    const targetScroll = lineTop - containerHeight / 2 + lineHeight / 2;
    lyricsBox.scrollTo({
      top: targetScroll,
      behavior: "smooth"
    });
  }
}

playPauseBtn.addEventListener("click", () => {
  if (audioPlayer.paused) {
    audioPlayer.play();
  } else {
    audioPlayer.pause();
  }
});

restartBtn.addEventListener("click", () => {
  audioPlayer.currentTime = 0;
  audioPlayer.play();
});

muteBtn.addEventListener("click", () => {
  audioPlayer.muted = !audioPlayer.muted;
  muteBtn.textContent = audioPlayer.muted ? "🔇" : "🔊";
});

volumeBar.addEventListener("input", () => {
  audioPlayer.volume = volumeBar.value;
  audioPlayer.muted = Number(volumeBar.value) === 0;
  muteBtn.textContent = audioPlayer.muted ? "🔇" : "🔊";
});

progressBar.addEventListener("input", () => {
  if (!audioPlayer.duration) return;
  const seekTime = (progressBar.value / 100) * audioPlayer.duration;
  audioPlayer.currentTime = seekTime;
});

audioPlayer.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(audioPlayer.duration);
});

audioPlayer.addEventListener("timeupdate", () => {
  updateProgress();
  highlightLyrics();
});

audioPlayer.addEventListener("play", updatePlayButton);
audioPlayer.addEventListener("pause", updatePlayButton);
audioPlayer.addEventListener("ended", updatePlayButton);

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

setInterval(createHeart, 600);

// init
renderLyrics();
updatePlayButton();