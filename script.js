const passwordScreen = document.getElementById("passwordScreen");
const wrongScreen = document.getElementById("wrongScreen");
const countScreen = document.getElementById("countScreen");
const giftScreen = document.getElementById("giftScreen");
const mainCard = document.getElementById("mainCard");

const passwordInput = document.getElementById("passwordInput");
const passwordButton = document.getElementById("passwordButton");

const countNumber = document.getElementById("countNumber");
const giftBox = document.getElementById("giftBox");

const openButton = document.getElementById("openButton");
const messageModal = document.getElementById("messageModal");
const closeMessageButton = document.getElementById("closeMessageButton");

const starButton = document.getElementById("starButton");
const secretModal = document.getElementById("secretModal");
const closeSecretButton = document.getElementById("closeSecretButton");

const confettiArea = document.getElementById("confettiArea");

// ここを好きなパスワードに変更する
const correctPassword = "20030616";

passwordButton.addEventListener("click", function() {
  checkPassword();
});

passwordInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    checkPassword();
  }
});

function checkPassword() {
  const inputPassword = passwordInput.value;

  if (inputPassword === correctPassword) {
    passwordScreen.classList.add("hidden");
    countScreen.classList.remove("hidden");
    startCountdown();
  } else {
    passwordScreen.classList.add("hidden");
    wrongScreen.classList.remove("hidden");
  }
}

function startCountdown() {
  let count = 3;
  countNumber.textContent = count;

  const timer = setInterval(function() {
    count--;

    if (count > 0) {
      countNumber.textContent = count;
    } else {
      clearInterval(timer);
      countScreen.classList.add("hidden");
      giftScreen.classList.remove("hidden");
    }
  }, 1000);
}

giftBox.addEventListener("click", function() {
  giftScreen.classList.add("hidden");
  mainCard.classList.remove("hidden");
  createConfetti();
});

openButton.addEventListener("click", function() {
  messageModal.classList.remove("hidden");
});

closeMessageButton.addEventListener("click", function() {
  messageModal.classList.add("hidden");
});

messageModal.addEventListener("click", function(event) {
  if (event.target === messageModal) {
    messageModal.classList.add("hidden");
  }
});

starButton.addEventListener("click", function() {
  secretModal.classList.remove("hidden");
});

closeSecretButton.addEventListener("click", function() {
  secretModal.classList.add("hidden");
});

secretModal.addEventListener("click", function(event) {
  if (event.target === secretModal) {
    secretModal.classList.add("hidden");
  }
});

function createConfetti() {
  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor = getRandomColor();
    confetti.style.animationDuration = Math.random() * 2 + 2 + "s";
    confetti.style.animationDelay = Math.random() * 0.4 + "s";

    confettiArea.appendChild(confetti);

    setTimeout(function() {
      confetti.remove();
    }, 4500);
  }
}

function getRandomColor() {
  const colors = [
    "#ff6f91",
    "#ffcc70",
    "#6ecbff",
    "#95e1d3",
    "#cdb4db",
    "#ffffff"
  ];

  return colors[Math.floor(Math.random() * colors.length)];
}