const IMAGE_SRC = "image/puzzle.jpg";

const puzzleBoard = document.getElementById("puzzleBoard");
const hintOverlay = document.getElementById("hintOverlay");
const previewImage = document.getElementById("previewImage");
const modalPreviewImage = document.getElementById("modalPreviewImage");

const movesCount = document.getElementById("movesCount");
const timerEl = document.getElementById("timer");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const shuffleBtn = document.getElementById("shuffleBtn");
const hintBtn = document.getElementById("hintBtn");
const previewBtn = document.getElementById("previewBtn");
const closePreviewBtn = document.getElementById("closePreviewBtn");

const previewModal = document.getElementById("previewModal");
const successModal = document.getElementById("successModal");
const playAgainBtn = document.getElementById("playAgainBtn");

const finalTime = document.getElementById("finalTime");
const finalMoves = document.getElementById("finalMoves");
const finalLevel = document.getElementById("finalLevel");

const difficultyButtons = document.querySelectorAll(".difficulty-btn");
const heartsContainer = document.getElementById("hearts-container");

let size = 3;
let tiles = [];
let moves = 0;
let seconds = 0;
let timerInterval = null;
let selectedIndex = null;
let draggedIndex = null;

previewImage.src = IMAGE_SRC;
modalPreviewImage.src = IMAGE_SRC;
hintOverlay.style.backgroundImage = `url(${IMAGE_SRC})`;

function formatTime(totalSeconds) {
    const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const secs = String(totalSeconds % 60).padStart(2, "0");
    return `${mins}:${secs}`;
}

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        seconds++;
        timerEl.textContent = formatTime(seconds);
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function resetStats() {
    moves = 0;
    seconds = 0;
    movesCount.textContent = "0";
    timerEl.textContent = "00:00";
    updateProgress();
}

function createSolvedArray() {
    return Array.from({ length: size * size }, (_, i) => i);
}

function shuffleArray(arr) {
    const newArr = [...arr];
    for (let i = newArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
}

function isSolved() {
    return tiles.every((tile, index) => tile === index);
}

function updateProgress() {
    const correctCount = tiles.filter((tile, index) => tile === index).length;
    const percent = Math.round((correctCount / tiles.length) * 100);
    progressText.textContent = `${percent}%`;
    progressFill.style.width = `${percent}%`;
}

function renderPuzzle() {
    puzzleBoard.innerHTML = "";
    puzzleBoard.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    puzzleBoard.style.gridTemplateRows = `repeat(${size}, 1fr)`;

    tiles.forEach((tileValue, currentIndex) => {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "tile";
        if (selectedIndex === currentIndex) tile.classList.add("selected");
        if (tileValue === currentIndex) tile.classList.add("correct");

        tile.draggable = true;

        const correctRow = Math.floor(tileValue / size);
        const correctCol = tileValue % size;

        const x = size === 1 ? 0 : (correctCol / (size - 1)) * 100;
        const y = size === 1 ? 0 : (correctRow / (size - 1)) * 100;

        tile.style.backgroundImage = `url(${IMAGE_SRC})`;
        tile.style.backgroundSize = `${size * 100}% ${size * 100}%`;
        tile.style.backgroundPosition = `${x}% ${y}%`;

        // Click support (important for mobile)
        tile.addEventListener("click", () => handleTileSelection(currentIndex));

        // Drag & drop support
        tile.addEventListener("dragstart", () => {
            draggedIndex = currentIndex;
            requestAnimationFrame(() => tile.classList.add("dragging"));
        });

        tile.addEventListener("dragend", () => {
            tile.classList.remove("dragging");
        });

        tile.addEventListener("dragover", (e) => {
            e.preventDefault();
        });

        tile.addEventListener("drop", (e) => {
            e.preventDefault();
            if (draggedIndex === null || draggedIndex === currentIndex) return;
            swapTiles(draggedIndex, currentIndex);
            draggedIndex = null;
        });

        puzzleBoard.appendChild(tile);
    });

    updateProgress();
}

function handleTileSelection(index) {
    if (selectedIndex === null) {
        selectedIndex = index;
        renderPuzzle();
        return;
    }

    if (selectedIndex === index) {
        selectedIndex = null;
        renderPuzzle();
        return;
    }

    swapTiles(selectedIndex, index);
    selectedIndex = null;
}

function swapTiles(indexA, indexB) {
    [tiles[indexA], tiles[indexB]] = [tiles[indexB], tiles[indexA]];
    moves++;
    movesCount.textContent = moves;
    renderPuzzle();

    if (isSolved()) {
        stopTimer();
        showSuccessModal();
        burstHearts(24);
    }
}

function shufflePuzzle() {
    selectedIndex = null;
    stopTimer();
    resetStats();

    let shuffled;
    do {
        shuffled = shuffleArray(createSolvedArray());
    } while (shuffled.every((tile, index) => tile === index));

    tiles = shuffled;
    renderPuzzle();
    startTimer();
}

function setDifficulty(newSize) {
    size = newSize;
    difficultyButtons.forEach((btn) => {
        btn.classList.toggle("active", Number(btn.dataset.size) === size);
    });
    shufflePuzzle();
}

function showHint() {
    hintOverlay.classList.add("show");
    setTimeout(() => {
        hintOverlay.classList.remove("show");
    }, 2200);
}

function openPreviewModal() {
    previewModal.classList.add("show");
}

function closePreviewModal() {
    previewModal.classList.remove("show");
}

function showSuccessModal() {
    finalTime.textContent = formatTime(seconds);
    finalMoves.textContent = moves;
    finalLevel.textContent = `${size} x ${size}`;
    successModal.classList.add("show");
}

function closeSuccessModal() {
    successModal.classList.remove("show");
}

shuffleBtn.addEventListener("click", shufflePuzzle);
hintBtn.addEventListener("click", showHint);
previewBtn.addEventListener("click", openPreviewModal);
closePreviewBtn.addEventListener("click", closePreviewModal);

previewModal.addEventListener("click", (e) => {
    if (e.target === previewModal) closePreviewModal();
});

playAgainBtn.addEventListener("click", () => {
    closeSuccessModal();
    shufflePuzzle();
});

difficultyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const newSize = Number(btn.dataset.size);
        setDifficulty(newSize);
    });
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

function burstHearts(total = 12) {
    for (let i = 0; i < total; i++) {
        setTimeout(() => createHeart(), i * 80);
    }
}

setInterval(createHeart, 600);

// Init
tiles = createSolvedArray();
shufflePuzzle();