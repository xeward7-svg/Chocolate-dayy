function goSurprise() {
  window.location.href = "surprise.html";
}

function toggleMode() {
  document.body.classList.toggle("dark");
}

// Music toggle
function toggleMusic() {
  const music = document.getElementById("bgMusic");
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}

// Valentine countdown
const timerEl = document.getElementById("timer");
if (timerEl) {
  const valentine = new Date(new Date().getFullYear(), 1, 14);

  function updateCountdown() {
    const now = new Date();
    const diff = valentine - now;

    if (diff <= 0) {
      timerEl.innerText = "Today 💘";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    timerEl.innerText = `${days} days`;
  }

  updateCountdown();
  setInterval(updateCountdown, 60000);
}

// Sparkles
setInterval(() => {
  const sparkle = document.createElement("div");
  sparkle.className = "sparkle";
  sparkle.innerText = "✨";
  sparkle.style.left = Math.random() * 100 + "vw";
  sparkle.style.top = Math.random() * 100 + "vh";
  document.getElementById("sparkle-container").appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1800);
}, 1200);