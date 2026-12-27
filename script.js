// JEKAY'S FIRST MONTHSARY WEBSITE ♡

const welcomeScreen = document.getElementById("welcomeScreen");
const mainContent = document.getElementById("mainContent");
const openButton = document.getElementById("openButton");

openButton.addEventListener("click", () => {
  welcomeScreen.classList.add("fade-out");
  setTimeout(() => {
    welcomeScreen.style.display = "none";
    mainContent.classList.remove("hidden");
    createHearts();
  }, 800);
});

// First monthsary: December 27, 2026 (month index 11 = December)
const monthsaryDate = new Date(2026, 11, 27, 0, 0, 0);

function updateCountdown() {
  const difference = monthsaryDate - new Date();
  const elements = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
  };
  const message = document.getElementById("countdownMessage");

  if (difference <= 0) {
    Object.values(elements).forEach(element => element.textContent = "00");
    message.textContent = "Happy First Monthsary, Jekay! ♡";
    return;
  }

  const values = {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60)
  };

  Object.keys(values).forEach(key => {
    elements[key].textContent = String(values[key]).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Appreciation cards
const reasonCards = document.querySelectorAll(".reason-card");
const reasonResult = document.getElementById("reasonResult");

reasonCards.forEach(card => {
  card.addEventListener("click", () => {
    reasonResult.textContent = "♡ " + card.dataset.message;
    reasonResult.animate(
      [{opacity: 0, transform: "translateY(10px)"}, {opacity: 1, transform: "translateY(0)"}],
      {duration: 500, easing: "ease"}
    );
  });
});

// Final surprise
const surpriseButton = document.getElementById("surpriseButton");
const finalMessage = document.getElementById("finalMessage");

surpriseButton.addEventListener("click", () => {
  finalMessage.classList.remove("hidden");
  surpriseButton.textContent = "Surprise opened! ♡";
  surpriseButton.disabled = true;
  finalMessage.scrollIntoView({behavior: "smooth", block: "center"});
  createHearts();
});

// Floating hearts
function createHearts() {
  const container = document.getElementById("floatingHearts");
  const heartSymbols = ["♡", "♥", "💗", "💕"];

  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("span");
    heart.classList.add("heart");
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (12 + Math.random() * 18) + "px";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";
    heart.style.animationDelay = (Math.random() * 2) + "s";
    container.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  }
}
